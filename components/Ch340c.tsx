import type { ChipProps } from "@tscircuit/props"

const pinLabels = {
  pin1: ["GND"],
  pin2: ["TXD"],
  pin3: ["RXD"],
  pin4: ["V3"],
  pin5: ["UDP"],
  pin6: ["UDM"],
  pin7: ["NC"],
  pin8: ["OUT"],
  pin9: ["CTS"],
  pin10: ["DSR"],
  pin11: ["RI"],
  pin12: ["DCD"],
  pin13: ["DTR"],
  pin14: ["RTS"],
  pin15: ["R232"],
  pin16: ["VCC"],
} as const

const pinAttributes = {
  pin1: { requiresGround: true },
  pin2: { isOutput: true },
  pin3: { isInput: true },
  pin4: { requiresPower: true },
  pin13: { isOutput: true },
  pin14: { isOutput: true },
  pin15: { isInput: true },
  pin16: { requiresPower: true },
} as const

/**
 * WCH CH340C, SOP-16, internal oscillator (no crystal needed).
 * 1=GND 2=TXD 3=RXD 4=V3 5=UD+ 6=UD- 7=NC 8=OUT#
 * 9=CTS# 10=DSR# 11=RI# 12=DCD# 13=DTR# 14=RTS# 15=R232 16=VCC
 *
 * Powered at 3.3V with V3 tied to VCC, so UART pins are 3.3V TTL.
 * R232 must be low for non-inverted UART; it has an internal pull-down,
 * but this design ties it directly to GND for determinism.
 */
export const Ch340c = (props: ChipProps<typeof pinLabels>) => (
  <chip
    pinLabels={pinLabels}
    pinAttributes={pinAttributes}
    manufacturerPartNumber="CH340C"
    supplierPartNumbers={{ jlcpcb: ["C84681"] }}
    footprint="soic16"
    {...props}
  />
)
