import type { ChipProps } from "@tscircuit/props"

const pinLabels = {
  pin1: ["I1", "O11"],
  pin2: ["GND"],
  pin3: ["I2", "O21"],
  pin4: ["I3", "O22"],
  pin5: ["VBUS"],
  pin6: ["I4", "O12"],
} as const

const pinAttributes = {
  pin2: { requiresGround: true },
} as const

/**
 * USBLC6-2P6(UMW), JLCPCB C29780639, SOT-563 0.5mm pitch.
 * Two bidirectional ESD channels: O11/O12 are D+, O21/O22 are D-.
 * VBUS is also clamped to GND internally.
 */
export const Usblc6_2p6 = (props: ChipProps<typeof pinLabels>) => (
  <chip
    pinLabels={pinLabels}
    pinAttributes={pinAttributes}
    supplierPartNumbers={{ jlcpcb: ["C29780639"] }}
    manufacturerPartNumber="USBLC6-2P6(UMW)"
    footprint="dfn6_p0.5mm_w1.9602mm_pw0.28mm_pl0.68mm_pin1location(leftside,bottom)"
    cadModel={{
      objUrl:
        "https://modelcdn.tscircuit.com/easyeda_models/assets/C29780639.obj?uuid=52c348d94bf141ea80650d0613706b8c",
      stepUrl:
        "https://modelcdn.tscircuit.com/easyeda_models/assets/C29780639.step?uuid=52c348d94bf141ea80650d0613706b8c",
      pcbRotationOffset: 0,
      modelOriginPosition: { x: -0.0000508, y: 0, z: 0 },
    }}
    {...props}
  />
)
