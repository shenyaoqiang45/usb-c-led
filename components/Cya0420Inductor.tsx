import type { InductorProps } from "@tscircuit/props"

/**
 * CYA0420-2.2UH, JLCPCB C19274348.
 * 2.2uH +/-20%, 3A rated / 5A saturation, 58mOhm, SMD 4.7x4.2mm.
 * Footprint is the 100% copper-IoU match imported from the LCSC part.
 */
export const Cya0420Inductor = (
  props: Omit<InductorProps, "inductance" | "maxCurrentRating">
) => (
  <inductor
    inductance="2.2uH"
    maxCurrentRating="3A"
    supplierPartNumbers={{ jlcpcb: ["C19274348"] }}
    manufacturerPartNumber="CYA0420-2.2UH"
    footprint="smdpads2_p3.7998mm_pw1.5mm_ph2mm"
    {...props}
  />
)
