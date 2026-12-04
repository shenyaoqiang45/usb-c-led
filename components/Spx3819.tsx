import type { ChipProps } from "@tscircuit/props"

/**
 * SPX3819M5-L/TR adjustable LDO, SOT-23-5 (AR10 V1 sheet 9 U23/U24/U25).
 * 500mA low-dropout regulator, ADJ version: Vout = 1.235 * (1 + Rtop/Rbot).
 *
 * Pinout: 1=IN 2=GND 3=EN 4=ADJ/NC 5=OUT.
 * EN is tied high to VCC_IN in AR10; ADJ divider sets laser anode voltage:
 *   B/G: 120k/30k -> 6.2V, R: 68k/30k -> 4.0V.
 */
const pinLabels = {
  pin1: ["IN"],
  pin2: ["GND"],
  pin3: ["EN"],
  pin4: ["ADJ"],
  pin5: ["OUT"],
} as const

const pinAttributes = {
  pin1: { requiresPower: true },
  pin2: { requiresGround: true },
} as const

/** SPX3819M5-L/TR, SOT-23-5 adjustable LDO. */
export const Spx3819 = (props: ChipProps<typeof pinLabels>) => (
  <chip
    pinLabels={pinLabels}
    pinAttributes={pinAttributes}
    manufacturerPartNumber="SPX3819M5-L/TR"
    footprint="sot23_5_w1.92mm_h2.74mm_p0.95mm_pl0.8mm_pw0.764mm"
    {...props}
  />
)
