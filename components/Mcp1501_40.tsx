import type { ChipProps } from "@tscircuit/props"

const pinLabels = {
  pin1: ["OUT"],
  pin2: ["GND1"],
  pin3: ["GND2"],
  pin4: ["N_SHDN"],
  pin5: ["GND3"],
  pin6: ["VDD"],
} as const

const pinAttributes = {
  pin1: { isOutput: true, providesPower: true, providesVoltage: "4.096V" },
  pin4: { isInput: true },
} as const

/**
 * Microchip MCP1501T-40E/CHY, SOT-23-6, JLCPCB C510879.
 * 4.096V series reference, +/-0.1%, 50 ppm/C, 20 mA source, 110 uVrms noise.
 * N_SHDN is tied to VDD so the reference is always enabled.
 */
export const Mcp1501_40 = (props: ChipProps<typeof pinLabels>) => (
  <chip
    pinLabels={pinLabels}
    pinAttributes={pinAttributes}
    manufacturerPartNumber="MCP1501T-40E/CHY"
    supplierPartNumbers={{ jlcpcb: ["C510879"] }}
    footprint="dfn6_p0.95mm_w3.3702mm_pw0.532mm_pl1.072mm_pin1location(leftside,bottom)"
    cadModel={{
      objUrl:
        "https://modelcdn.tscircuit.com/easyeda_models/assets/C510879.obj?uuid=229b69761e2c45dba6a83d8866dec72d",
      stepUrl:
        "https://modelcdn.tscircuit.com/easyeda_models/assets/C510879.step?uuid=229b69761e2c45dba6a83d8866dec72d",
      pcbRotationOffset: 90,
      modelOriginPosition: { x: -0.000012700000070253736, y: 0.000012700000070253736, z: -0.048939 },
    }}
    {...props}
  />
)
