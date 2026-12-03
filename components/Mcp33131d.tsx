import type { ChipProps } from "@tscircuit/props"

const pinLabels = {
  pin1: ["VREF"],
  pin2: ["AVDD"],
  pin3: ["AIN_POS"],
  pin4: ["AIN_NEG"],
  pin5: ["GND"],
  pin6: ["CNVST"],
  pin7: ["SDO"],
  pin8: ["SCLK"],
  pin9: ["SDI"],
  pin10: ["DVIO"],
} as const

const pinAttributes = {
  pin1: { requiresPower: true },
  pin2: { requiresPower: true },
  pin5: { requiresGround: true },
  pin7: { isOutput: true },
  pin10: { requiresPower: true },
} as const

/**
 * Microchip MCP33131D-10-E/MS, MSOP-10, JLCPCB C635978.
 * 16-bit, 1 Msps, fully differential SAR ADC. VREF 2.5-5.1V, AVDD 1.8V,
 * DVIO 1.7-5.5V. This board uses VREF=4.096V, AVDD=1.8V, DVIO=3.3V.
 */
export const Mcp33131d = (props: ChipProps<typeof pinLabels>) => (
  <chip
    pinLabels={pinLabels}
    pinAttributes={pinAttributes}
    manufacturerPartNumber="MCP33131D-10-E/MS"
    supplierPartNumbers={{ jlcpcb: ["C635978"] }}
    footprint="dfn10_pillpads_p0.5mm_w5.84mm_pw0.28mm_pl1.62mm_pin1location(leftside,bottom)"
    cadModel={{
      objUrl:
        "https://modelcdn.tscircuit.com/easyeda_models/assets/C635978.obj?uuid=a8ab40c7a7c54773a59b712bf86c7131",
      stepUrl:
        "https://modelcdn.tscircuit.com/easyeda_models/assets/C635978.step?uuid=a8ab40c7a7c54773a59b712bf86c7131",
      pcbRotationOffset: 0,
      modelOriginPosition: { x: 0, y: 0, z: 0 },
    }}
    {...props}
  />
)
