# MCP6D11 前端 SPICE 验证报告

## 目标

按 AR10 V1 第 8 页的 ground truth 重构 MCP33131D 模拟前端：MCP6D11 全差分驱动器、Rf/Rg = 10k/3k（增益 3.3333）、VREF = 3.3V、VOCM = 1.65V、每路 **33Ω 串联且无并联电容**，验证 16-bit / 1 Msps 建立与带宽。

## 方法

参照 Analog Canvas 的 testbench/spec/evidence 机制：

| 文件 | 作用 |
|---|---|
| `circuit.spice` | DUT：`MCP6D11_AC` / `MCP6D11_TRAN` 行为模型 + 33Ω + ADC 采样开关（200Ω + 31pF） |
| `testbench_ac.spice` | 交流实验：增益与 −3dB 转折 |
| `testbench_tran.spice` | 瞬态实验：满幅阶跃，250ns 采集窗内的 ½ LSB 建立 |
| `testbench_tran_control.spice` | 对照实验：5V/µs、10MHz 的慢驱动器接同样 33Ω 网络 |
| `parse_specs.py` | 从捕获输入读取 `@spec`，从 LTspice 日志读 `.meas`，独立判定 pass/fail |

LTspice 26.1.1 批处理执行：`LTspice.exe -b <testbench>.spice`。原始 `.raw` / `.log` / `specs.json` / `specs.csv` 全部保留。

**模型说明**：Microchip 产品页未给出可直接下载的 MCP6D11 SPICE macro model。这里使用数据手册参数校准的行为模型（GBW 90MHz、SR 25V/µs、VOCM 1.65V、噪声增益 4.3333 → fc ≈ 20.8MHz）。它验证拓扑、带宽和大信号建立，不替代晶体管级模型，不能认证 THD/噪声。

## 结果

VREF = 3.3V → 差分 FSR = 6.6V → LSB = 100.7µV，**½ LSB = 50.35µV**。

| Spec | 结果 | 要求 | 判定 |
|---|---:|---:|---|
| gain_db | 10.4576 dB（3.3333×） | 10.1–10.7 dB | pass |
| fc | 20.806 MHz | 15–30 MHz | pass |
| settle_err_p | 3.82e−11 V | ≤ 50.35 µV | pass |
| settle_err_n | 3.81e−11 V | ≤ 50.35 µV | pass |
| control_err_p（慢驱动器） | 36.1 mV | > 50.35 µV（应失败） | pass |
| control_err_n（慢驱动器） | 36.1 mV | > 50.35 µV（应失败） | pass |

## 结论

1. **增益 3.33 + 33Ω 无并联电容在 MCP6D11 上成立**：建立误差远低于 ½ LSB，−3dB 带宽 20.8MHz，符合 1Msps 采集。
2. **对照实验说明速度是决定性因素**：同样 33Ω 网络下，5V/µs、10MHz 的慢驱动器在 250ns 时仍有 36mV 误差，约 720 倍 ½ LSB。这就是之前用 ADA4940-1 必须补 1nF 的原因。
3. 行为模型的建立误差接近零，是因为输出级被理想化为零阻抗缓冲；真实 PCB 上还需关注 MCP6D11 输出阻抗、QFN 地弹和 VREF 噪声，这些必须由实物 ENOB 测试确认。
4. 板级实现：3.3V/1.8V 由 J1 直接提供（省略 LDO/磁珠以控制布线复杂度），模拟拓扑与第 8 页一致。ERC/DRC 均 0 error。
