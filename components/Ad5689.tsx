import type { ChipProps } from "@tscircuit/props"

/** TSSOP-16 pinout (matches datasheet Table 7, TSSOP column). */
const pinLabels = {
  pin1: ["VREF"],
  pin2: ["NC1"],
  pin3: ["VOUTA"],
  pin4: ["GND"],
  pin5: ["VDD"],
  pin6: ["NC2"],
  pin7: ["VOUTB"],
  pin8: ["SDO"],
  pin9: ["LDAC"],
  pin10: ["GAIN"],
  pin11: ["VLOGIC"],
  pin12: ["SCLK"],
  pin13: ["SYNC"],
  pin14: ["SDIN"],
  pin15: ["RESET"],
  pin16: ["RSTSEL"],
} as const

const pinAttributes = {
  pin2: { doNotConnect: true },
  pin4: { requiresGround: true },
  pin5: { requiresPower: true },
  pin6: { doNotConnect: true },
  pin8: { isOutput: true },
  pin11: { requiresPower: true },
} as const

/**
 * Analog Devices AD5689RARUZ, TSSOP-16, JLCPCB C495345.
 * Dual 16-bit nanoDAC+ with internal 2.5V reference (R variant), SPI,
 * buffered rail-to-rail voltage outputs, ±2 LSB INL (B grade).
 *
 * Pinout: 1=VREF 2=NC 3=VOUTA 4=GND 5=VDD 6=NC 7=VOUTB 8=SDO
 *         9=LDAC 10=GAIN 11=VLOGIC 12=SCLK 13=SYNC 14=SDIN
 *         15=RESET 16=RSTSEL.
 *
 * GAIN tied to GND -> 0..VREF (2.5V) output span on both channels.
 * RSTSEL tied high -> power-up to midscale; RESET held high (inactive).
 */
export const Ad5689 = (props: ChipProps<typeof pinLabels>) => (
  <chip
    pinLabels={pinLabels}
    pinAttributes={pinAttributes}
    manufacturerPartNumber="AD5689RARUZ"
    supplierPartNumbers={{ jlcpcb: ["C495345"] }}
    footprint="tssop16_p0.65mm_w4mm_pw0.343mm_pl1.7315mm_rounded0.1715mm_pin1location(leftside,bottom)"
    cadModel={{
      objUrl:
        "https://modelcdn.tscircuit.com/easyeda_models/assets/C495345.obj?uuid=534f03d8fe164fbab551f91e5a792e30",
      stepUrl:
        "https://modelcdn.tscircuit.com/easyeda_models/assets/C495345.step?uuid=534f03d8fe164fbab551f91e5a792e30",
      pcbRotationOffset: 90,
      modelOriginPosition: { x: -0.00012700000002041634, y: 0, z: -0.019205 },
    }}
    {...props}
  />
)
