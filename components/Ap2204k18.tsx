import type { ChipProps } from "@tscircuit/props"

const pinLabels = {
  pin1: ["VIN"],
  pin2: ["GND"],
  pin3: ["EN"],
  pin4: ["ADJ"],
  pin5: ["VOUT"],
} as const

const pinAttributes = {
  pin3: { isInput: true },
  pin5: { isOutput: true, providesPower: true, providesVoltage: "1.8V" },
} as const

/**
 * AP2204K-1.8TRG1, SOT-23-5, JLCPCB C460338.
 * Fixed 1.8V / 200mA low-noise LDO for the ADC AVDD pin.
 * EN is tied to VIN; ADJ/NC is unused on the fixed-voltage variant.
 */
export const Ap2204k18 = (props: ChipProps<typeof pinLabels>) => (
  <chip
    pinLabels={pinLabels}
    pinAttributes={pinAttributes}
    manufacturerPartNumber="AP2204K-1.8TRG1"
    supplierPartNumbers={{ jlcpcb: ["C460338"] }}
    footprint="dfn6_missing(5)_p0.95mm_w3.47mm_pw0.49mm_pl1.16mm_pin1location(leftside,bottom)"
    cadModel={{
      objUrl:
        "https://modelcdn.tscircuit.com/easyeda_models/assets/C460338.obj?uuid=460193f9bf2d42e58cf3c2f675b07dc6",
      stepUrl:
        "https://modelcdn.tscircuit.com/easyeda_models/assets/C460338.step?uuid=460193f9bf2d42e58cf3c2f675b07dc6",
      pcbRotationOffset: 90,
      modelOriginPosition: { x: 0.004489450000050965, y: 0.000012700000070253736, z: -0.049083 },
    }}
    {...props}
  />
)
