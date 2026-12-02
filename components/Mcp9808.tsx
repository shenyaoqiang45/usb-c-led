import type { ChipProps } from "@tscircuit/props"

const pinLabels = {
  pin1: ["SDA"],
  pin2: ["SCL"],
  pin3: ["ALERT"],
  pin4: ["GND"],
  pin5: ["A2"],
  pin6: ["A1"],
  pin7: ["A0"],
  pin8: ["VDD"],
} as const

const pinAttributes = {
  pin4: { requiresGround: true },
  pin8: { requiresPower: true },
} as const

/**
 * Microchip MCP9808T-E/MS, MSOP-8, JLCPCB C129490.
 * 2.7-5.5V supply, I2C/SMBus, +/-0.5C accuracy, 13-bit resolution.
 * Pinout: 1=SDA 2=SCL 3=ALERT(open-drain) 4=GND
 *         5=A2 6=A1 7=A0 8=VDD.
 *
 * The imported JLC footprint is named `dfn8_...` upstream but its copper
 * geometry matches the MSOP-8 land pattern; keep the imported string verbatim.
 */
export const Mcp9808 = (props: ChipProps<typeof pinLabels>) => (
  <chip
    pinLabels={pinLabels}
    pinAttributes={pinAttributes}
    manufacturerPartNumber="MCP9808T-E/MS"
    supplierPartNumbers={{ jlcpcb: ["C129490"] }}
    footprint="dfn8_p0.65mm_w5.9969mm_pw0.406mm_pl1.397mm_pin1location(leftside,bottom)"
    cadModel={{
      objUrl:
        "https://modelcdn.tscircuit.com/easyeda_models/assets/C129490.obj?uuid=ad9a0033bb724b3cb918db51ef2b8c4f",
      stepUrl:
        "https://modelcdn.tscircuit.com/easyeda_models/assets/C129490.step?uuid=ad9a0033bb724b3cb918db51ef2b8c4f",
      pcbRotationOffset: 0,
      modelOriginPosition: { x: 0, y: 0.000012699999999199463, z: 0 },
    }}
    {...props}
  />
)
