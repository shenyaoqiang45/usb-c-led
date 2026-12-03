# MCP33131D 模拟前端 SPICE 验证报告

## 方法（参照 Analog Canvas）

按 `cascode-ai/analog-canvas` 的测试夹具思路组织：

- `circuit.spice` = DUT（被测电路），只描述电路本身；
- `testbench_ac.spice` / `testbench_tran.spice` = 两个独立 experiment，分别加入激励、负载和分析；
- 每条验收要求写成 `.meas` 测量 + 紧邻的 `* @spec` 注释；
- 仿真由 LTspice 26.1.1 批处理执行，原始 `.raw`、`.log` 完整保留；
- `parse_specs.py` 从**捕获的输入文件**读取 `@spec`，从日志读取测量值，单独判定 pass/fail；只有测量值本身不构成通过。

命令：

```bash
LTspice.exe -b testbench_ac.spice
LTspice.exe -b testbench_tran.spice
python parse_specs.py
```

## 被测拓扑

- 单端 0–4.096V 输入 → 全差分输出，差模增益 1；
- VOCM = VREF/2 = 2.048V（10k/10k + 10µF）；
- 每路 22Ω + 1nF NPO 抗混叠 / kickback 滤波；
- ADC 输入按数据手册简化模型：200Ω 采样开关 + 31pF 采样电容；
- 最坏情况：采样电容从 0V 在 t=0 切到满量程输入，检验 250ns 最小 tACQ 内建立到 1/2 LSB。

> 仿真中的 FDA 用受控源实现，验证的是拓扑、带宽与建立时间；ADA4940-1 的噪声、GBW 与 THD 用数据手册参数另行核算，不把行为模型当作器件级失真证明。

## 规格判定

| Spec | 测量值 | 要求 | 判定 |
|---|---:|---:|---|
| `gain_db` | -8.3e-6 dB | -0.1 … 0.1 dB | pass |
| `fc` | 7.2348 MHz | 5 … 9 MHz | pass |
| `settle_err_p` | 56.6 µV | ≤ 62.5 µV（1/2 LSB） | pass |
| `settle_err_n` | 52.3 µV | ≤ 62.5 µV（1/2 LSB） | pass |

1/2 LSB = (2 × 4.096 V / 65536) / 2 = 62.5 µV。

数据手册参考网络是 22Ω + 1.7nF；在本模型下 250ns 建立误差约 3.1mV，不满足 16-bit 半 LSB。把 C 从 1.7nF 降到 1nF 后，电荷共享初始误差变大但时间常数降到 22ns，250ns 内误差压到 62.5µV 以下。代价是滤波转折频率从 4.26MHz 抬到 7.23MHz，1Msps 奈奎斯特 500kHz 处仍有足够带宽，但抗混叠 reliance 更依赖前端本身带宽限制与数字滤波。

## 器件级核算（数据手册参数）

- ADA4940-1：eN = 3.9 nV/√Hz，GBW = 260 MHz，THD = -122 dBc @ 50kHz。
- 驱动噪声：`eN × sqrt(pi/2 × fc)` = 3.9n × sqrt(1.5708 × 7.235M) ≈ **13.1 µVrms**。
- ADC 输入参考噪声（VREF=4.096V，保守取 SNR=89dB）：`VREF/√2 × 10^(-89/20)` ≈ **102.7 µVrms**；20% 上限 20.5 µVrms → 驱动噪声满足。
- GBW 要求 > 5 × fc = 36.2 MHz，260 MHz 满足。
- THD 要求 ≤ ADC THD - 10dB ≈ -109 dBc；50kHz 时 -122 dBc 满足，1MHz 时 -96 dBc 不满足，因此该模块按 **≤100kHz 高精度输入**定位，1Msps 用于采样率而非 1MHz 满幅线性度。

## 证据文件

- `circuit.spice`、`testbench_ac.spice`、`testbench_tran.spice`：捕获的输入
- `testbench_ac.raw`、`testbench_tran.raw`：LTspice 原始波形
- `testbench_ac.log`、`testbench_tran.log`：测量输出
- `specs.json`、`specs.csv`：规格判定
- `parse_specs.py`：可重复判定脚本
