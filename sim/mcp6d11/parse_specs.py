"""Collect LTspice .meas results and judge Analog Canvas-style @spec rules.

This mirrors the Analog Canvas spec protocol: measurements are produced by the
simulator, while pass/fail is decided from the captured input files.  A scalar
log line alone is not a passing spec.
"""
from __future__ import annotations

import csv
import hashlib
import json
import re
from datetime import datetime, timezone
from pathlib import Path

HERE = Path(__file__).resolve().parent
SOURCES = [HERE / "testbench_ac.spice", HERE / "testbench_tran.spice", HERE / "testbench_tran_control.spice"]
LOGS = [HERE / "testbench_ac.log", HERE / "testbench_tran.log", HERE / "testbench_tran_control.log"]
OUT_JSON = HERE / "specs.json"
OUT_CSV = HERE / "specs.csv"

SUFFIX = {"f": 1e-15, "p": 1e-12, "n": 1e-9, "u": 1e-6, "m": 1e-3, "k": 1e3, "meg": 1e6, "g": 1e9, "t": 1e12}
NUM = re.compile(r"[-+]?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?", re.I)


def number(token: str) -> float:
    token = token.strip()
    match = NUM.match(token)
    if not match:
        raise ValueError(f"bad number: {token}")
    value = float(match.group(0))
    suffix = token[match.end():].lower()
    if suffix:
        if suffix not in SUFFIX:
            raise ValueError(f"bad SPICE suffix: {token}")
        value *= SUFFIX[suffix]
    return value


def parse_spec(line: str) -> dict | None:
    match = re.match(r"\s*\*\s*@spec\s+(\w+)(.*)$", line)
    if not match:
        return None
    name, rest = match.group(1), match.group(2).strip()
    condition = {"kind": "unconstrained"}
    rest = re.sub(r"\bunit=(\S+)", lambda m: rest_set("unit", m.group(1)), rest)
    rest = re.sub(r"\bgroup=(\"[^\"]*\"|\S+)", lambda m: rest_set("group", m.group(1).strip('"')), rest)
    rest = re.sub(r"\blabel=(\"[^\"]*\"|\S+)", lambda m: rest_set("label", m.group(1).strip('"')), rest)
    rest = rest.strip()
    if rest.startswith("<="):
        condition = {"kind": "<=", "value": number(rest[2:])}
    elif rest.startswith(">="):
        condition = {"kind": ">=", "value": number(rest[2:])}
    elif rest.startswith("<"):
        condition = {"kind": "<", "value": number(rest[1:])}
    elif rest.startswith(">"):
        condition = {"kind": ">", "value": number(rest[1:])}
    elif rest.startswith("range"):
        _, lo, hi = rest.split()
        condition = {"kind": "range", "min": number(lo), "max": number(hi)}
    return {
        "name": name,
        "text": line.strip(),
        "condition": condition,
        "unit": getattr(parse_spec, "unit", ""),
        "group": getattr(parse_spec, "group", ""),
    }


def rest_set(key: str, value: str) -> str:
    setattr(parse_spec, key, value)
    return ""


def judge(value: float | None, condition: dict) -> tuple[str, str]:
    if value is None:
        return "not-evaluated", "measurement-missing"
    kind = condition["kind"]
    if kind == "<=":
        ok = value <= condition["value"] * (1 + 1e-12)
    elif kind == "<":
        ok = value < condition["value"] * (1 - 1e-12)
    elif kind == ">=":
        ok = value >= condition["value"] * (1 - 1e-12)
    elif kind == ">":
        ok = value > condition["value"] * (1 + 1e-12)
    elif kind == "range":
        ok = condition["min"] * (1 - 1e-12) <= value <= condition["max"] * (1 + 1e-12)
    else:
        return "unconstrained", "no-spec"
    return ("pass", "satisfied") if ok else ("failed", "outside-spec")


def main() -> None:
    specs: list[dict] = []
    for path in SOURCES:
        for lineno, line in enumerate(path.read_text(encoding="utf-8").splitlines(), 1):
            parse_spec.unit = ""
            parse_spec.group = ""
            parsed = parse_spec(line)
            if parsed:
                parsed["source"] = path.name
                parsed["line"] = lineno
                specs.append(parsed)

    measurements: dict[str, float] = {}
    for path in LOGS:
        for line in path.read_text(encoding="utf-8", errors="replace").splitlines():
            if ":" not in line or "=" not in line:
                continue
            name, payload = line.split(":", 1)
            name = name.strip()
            if not re.fullmatch(r"\w+", name):
                continue
            payload = payload.split("=", 1)[1]
            numbers = [float(x) for x in NUM.findall(payload)]
            if not numbers:
                continue
            if "(dB," in payload or "dB," in payload:
                value = numbers[0]
            elif name == "fc":
                value = numbers[-1]
            else:
                value = numbers[0]
            measurements[name.lower()] = value

    digest = hashlib.sha256()
    for path in sorted(HERE.glob("*.spice")):
        digest.update(path.read_bytes())

    results = []
    for spec in specs:
        value = measurements.get(spec["name"].lower())
        verdict, reason = judge(value, spec["condition"])
        results.append({
            "source": spec["source"],
            "line": spec["line"],
            "text": spec["text"],
            "measurement": spec["name"],
            "value": value,
            "unit": spec["unit"],
            "condition": spec["condition"],
            "group": spec["group"],
            "judgment": verdict,
            "reason": reason,
        })

    report = {
        "runId": f"ltspice-{datetime.now(timezone.utc).strftime('%Y%m%dT%H%M%SZ')}",
        "preparedId": "mcp6d11-afe-v1",
        "inputDigest": digest.hexdigest(),
        "simulator": "LTspice 26.1.1",
        "inputs": [p.name for p in sorted(HERE.glob("*.spice"))],
        "results": results,
    }
    OUT_JSON.write_text(json.dumps(report, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    with OUT_CSV.open("w", newline="", encoding="utf-8-sig") as fh:
        writer = csv.writer(fh)
        writer.writerow(["runId", "source", "line", "measurement", "value", "unit", "condition", "judgment", "reason"])
        for item in results:
            writer.writerow([
                report["runId"], item["source"], item["line"], item["measurement"],
                item["value"], item["unit"], json.dumps(item["condition"], ensure_ascii=False),
                item["judgment"], item["reason"],
            ])
    for item in results:
        print(f"{item['measurement']:16s} {item['value']!s:>18s} {item['unit']:>3s}  {item['judgment']}")


if __name__ == "__main__":
    main()
