import type { ChipProps } from "@tscircuit/props"

/**
 * ISL58315CRTZ pinout from AR10 V1 sheet 9 (Intersil/Renesas, TQFN-40 5x5mm,
 * 0.4mm pitch, exposed pad = pin 41). Triple high-speed laser diode driver.
 *
 * 1-15 = D0..D14 (15-bit parallel pixel bus, DDR via DCLK)
 * 16=VSS0 17=SDIO 18=SCLK 19=SEN 20=VDD0 21=VDD1 22=CE
 * 23=VSS1 24=IOUT1(B) 25=VSS2 26=IOUT2(G) 27=NC 28=VSS3
 * 29=IOUT3(R) 30=VSS4 31=VSSA 32=REST 33=HTR_REF 34=HTR
 * 35=MON 36=VDDA 37=LOWP 38=VSL 39=RTZ 40=DCLK 41=GND(EP)
 *
 * Nets are deliberately neutral-named (PWR3V3/COM/...) to avoid tscircuit's
 * auto power-symbol ERC errors on nets beginning with "V".
 */
const pinLabels = {
  pin1: ["D0"], pin2: ["D1"], pin3: ["D2"], pin4: ["D3"], pin5: ["D4"],
  pin6: ["D5"], pin7: ["D6"], pin8: ["D7"], pin9: ["D8"], pin10: ["D9"],
  pin11: ["D10"], pin12: ["D11"], pin13: ["D12"], pin14: ["D13"], pin15: ["D14"],
  pin16: ["VSS0"], pin17: ["ISDIO"], pin18: ["ISCLK"], pin19: ["ISEN"],
  pin20: ["VDD0"], pin21: ["VDD1"], pin22: ["ICE"], pin23: ["VSS1"],
  pin24: ["IOUT1"], pin25: ["VSS2"], pin26: ["IOUT2"], pin27: ["NC"],
  pin28: ["VSS3"], pin29: ["IOUT3"], pin30: ["VSS4"], pin31: ["VSSA"],
  pin32: ["REST"], pin33: ["HTRREF"], pin34: ["HTR"], pin35: ["MON"],
  pin36: ["VDDA"], pin37: ["LOWP"], pin38: ["VSL"], pin39: ["RTZ"],
  pin40: ["DCLK"], pin41: ["GND"],
} as const

const pinAttributes = {
  pin16: { requiresGround: true },
  pin20: { requiresPower: true },
  pin21: { requiresPower: true },
  pin23: { requiresGround: true },
  pin25: { requiresGround: true },
  pin27: { doNotConnect: true },
  pin28: { requiresGround: true },
  pin30: { requiresGround: true },
  pin31: { requiresGround: true },
  pin36: { requiresPower: true },
  pin41: { requiresGround: true },
} as const

/** ISL58315CRTZ, TQFN-40 5x5mm P0.4mm with exposed thermal pad. */
export const Isl58315 = (props: ChipProps<typeof pinLabels>) => (
  <chip
    pinLabels={pinLabels}
    pinAttributes={pinAttributes}
    manufacturerPartNumber="ISL58315CRTZ"
    footprint="qfn40_w5mm_h5mm_p0.4mm_pw0.2mm_pl0.4mm_thermalpad"
    {...props}
  />
)
