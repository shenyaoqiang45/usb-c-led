import type { ChipProps } from "@tscircuit/props"

const pinLabels = {
  pin1: ["IN_NEG"],
  pin2: ["VOCM"],
  pin3: ["VS_POS"],
  pin4: ["OUT_POS"],
  pin5: ["OUT_NEG"],
  pin6: ["VS_NEG"],
  pin7: ["N_DISABLE"],
  pin8: ["IN_POS"],
} as const

const pinAttributes = {
  pin1: { isInput: true },
  pin2: { isInput: true },
  pin3: { isInput: true },
  pin4: { isOutput: true },
  pin5: { isOutput: true },
  pin6: { isInput: true },
  pin7: { isInput: true },
  pin8: { isInput: true },
} as const

/**
 * Analog Devices ADA4940-1ARZ, SOIC-8, JLCPCB C459899.
 * Fully differential ADC driver: 3.9 nV/sqrt(Hz), 260 MHz GBW,
 * 34 ns settling to 0.1%, adjustable VOCM. Single-supply 5V on this board.
 */
export const Ada4940 = (props: ChipProps<typeof pinLabels>) => (
  <chip
    pinLabels={pinLabels}
    pinAttributes={pinAttributes}
    manufacturerPartNumber="ADA4940-1ARZ"
    supplierPartNumbers={{ jlcpcb: ["C459899"] }}
    footprint="soic8_pillpads_w7mm_pw0.59mm_pl1.8mm_pin1location(leftside,bottom)"
    cadModel={{
      objUrl:
        "https://modelcdn.tscircuit.com/easyeda_models/assets/C459899.obj?uuid=ec3b9f9b31a74655be3e55848dbee9c1",
      stepUrl:
        "https://modelcdn.tscircuit.com/easyeda_models/assets/C459899.step?uuid=ec3b9f9b31a74655be3e55848dbee9c1",
      pcbRotationOffset: 0,
      modelOriginPosition: { x: -0.000012700000070253736, y: 0, z: 0 },
    }}
    {...props}
  />
)
