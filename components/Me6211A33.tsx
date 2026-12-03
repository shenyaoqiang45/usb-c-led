import type { ChipProps } from "@tscircuit/props"

const pinLabels = {
  pin1: ["VSS"],
  pin2: ["VOUT"],
  pin3: ["VIN"],
} as const

const pinAttributes = {
  pin1: { requiresGround: true },
  pin2: { isOutput: true, providesPower: true, providesVoltage: "3.3V" },
  pin3: { requiresPower: true },
} as const

/**
 * Microne ME6211A33M3G-N, SOT-23-3, fixed 3.3V / 500mA LDO.
 * JLCPCB C168807. Pin order from the imported JLC footprint:
 * 1=VSS(GND), 2=VOUT, 3=VIN.
 */
export const Me6211A33 = (props: ChipProps<typeof pinLabels>) => (
  <chip
    pinLabels={pinLabels}
    pinAttributes={pinAttributes}
    supplierPartNumbers={{ jlcpcb: ["C168807"] }}
    manufacturerPartNumber="ME6211A33M3G-N"
    footprint="sot23w_p1.23mm_pw0.6mm_pl1.07mm_pin1location(rightside,bottom)"
    cadModel={{
      objUrl:
        "https://modelcdn.tscircuit.com/easyeda_models/assets/C168807.obj?uuid=cefd4596db214da394d9632b2b88f8f2",
      stepUrl:
        "https://modelcdn.tscircuit.com/easyeda_models/assets/C168807.step?uuid=cefd4596db214da394d9632b2b88f8f2",
      pcbRotationOffset: 90,
      modelOriginPosition: { x: 0.0000127, y: 0, z: 0 },
    }}
    {...props}
  />
)
