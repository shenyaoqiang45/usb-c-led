import { SmdUsbC } from "./components/SmdUsbC"
import { Sy8089A1Aac } from "./components/Sy8089A1Aac"
import { Cya0420Inductor } from "./components/Cya0420Inductor"

/**
 * USB-C 5V -> 3.3V synchronous buck.
 *
 * Design anchors:
 * - U1 SY8089A1AAC: 2.5-5.5V in, 1.5MHz, 2A, Vfb = 0.6V.
 * - Vout = 0.6 * (1 + R4/R5) = 0.6 * (1 + 100k/22.1k) = 3.315V (+0.45%).
 * - L1 ripple at 5V->3.315V / 1.5MHz: about 0.34App; peak about 2.17A at 2A load.
 * - USB-C CC1/CC2 each have 5.1k Rd to GND: 5V default, up to 3A advertised.
 * - EN is tied to VBUS, so the regulator starts as soon as the cable is inserted.
 */
export default () => (
  <board
    width="40mm"
    height="24mm"
    minTraceToHoleEdgeClearance="0.2mm"
    minTraceToPadEdgeClearance="0.2mm"
    minViaEdgeToPadEdgeClearance="0.2mm"
    minViaHoleEdgeToViaHoleEdgeClearance="0.3mm"
    pcbStyle={{
      viaHoleDiameter: "0.3mm",
      viaPadDiameter: "0.4mm",
    }}
  >
    <schematicsheet name="Main" displayName="USB-C 5V to 3.3V Buck">
      {/* USB-C receptacle: VBUS/GND on both orientation pairs, CC pull-downs. */}
      <SmdUsbC
        name="J1"
        pcbX="-14mm"
        pcbY="0mm"
        pcbRotation="-90deg"
        noConnect={["SBU1", "SBU2", "DP1", "DP2", "DM1", "DM2"]}
        pinAttributes={{
          VBUS1: { providesPower: true },
          GND1: { providesGround: true },
        }}
        connections={{
          VBUS1: "net.VBUS",
          VBUS2: "net.VBUS",
          VBUS_A9: "net.VBUS",
          VBUS_B4: "net.VBUS",
          GND1: "net.GND",
          GND2: "net.GND",
          GND_A12: "net.GND",
          GND_B1: "net.GND",
          CC1: "net.CC1",
          CC2: "net.CC2",
        }}
      />
      <resistor
        name="R1"
        resistance="5.1k"
        footprint="jlcpcb:C25905"
        cadModel="0402"
        manufacturerPartNumber="0402WGF5101TCE"
        supplierPartNumbers={{ jlcpcb: ["C25905"] }}
        pcbX="-9mm"
        pcbY="8mm"
        connections={{ pin1: "net.CC1", pin2: "net.GND" }}
      />
      <resistor
        name="R2"
        resistance="5.1k"
        footprint="jlcpcb:C25905"
        cadModel="0402"
        manufacturerPartNumber="0402WGF5101TCE"
        supplierPartNumbers={{ jlcpcb: ["C25905"] }}
        pcbX="-6mm"
        pcbY="8mm"
        connections={{ pin1: "net.CC2", pin2: "net.GND" }}
      />

      {/* Input decoupling: 10uF bulk, meets the datasheet's >=10uF requirement. */}
      <capacitor
        name="C1"
        capacitance="10uF"
        footprint="jlcpcb:C15850"
        cadModel="0805"
        manufacturerPartNumber="CL21A106KAYNNNE"
        supplierPartNumbers={{ jlcpcb: ["C15850"] }}
        pcbX="-8mm"
        pcbY="4mm"
        connections={{ pin1: "net.VBUS", pin2: "net.GND" }}
      />
      {/* Buck converter. EN high = on; LX is the switching node. */}
      <Sy8089A1Aac
        name="U1"
        pcbX="-1mm"
        pcbY="1mm"
        connections={{
          EN: "net.VBUS",
          GND: "net.GND",
          LX: "net.SW",
          IN: "net.VBUS",
          FB: "net.FB",
        }}
      />
      <Cya0420Inductor
        name="L1"
        pinAttributes={{ pin2: { providesPower: true } }}
        pcbX="6mm"
        pcbY="1mm"
        connections={{ pin1: "net.SW", pin2: "net.VOUT_3V3" }}
      />

      {/* Output decoupling and feedback divider. */}
      <capacitor
        name="C3"
        capacitance="22uF"
        footprint="jlcpcb:C380340"
        cadModel="0805"
        manufacturerPartNumber="TCC0805X5R226M6R3FT"
        supplierPartNumbers={{ jlcpcb: ["C380340"] }}
        pcbX="12mm"
        pcbY="5mm"
        connections={{ pin1: "net.VOUT_3V3", pin2: "net.GND" }}
      />
      <capacitor
        name="C4"
        capacitance="100nF"
        footprint="jlcpcb:C1525"
        cadModel="0402"
        manufacturerPartNumber="CL05B104KO5NNNC"
        supplierPartNumbers={{ jlcpcb: ["C1525"] }}
        pcbX="12mm"
        pcbY="-2mm"
        connections={{ pin1: "net.VOUT_3V3", pin2: "net.GND" }}
      />
      <resistor
        name="R4"
        resistance="100k"
        footprint="jlcpcb:C25741"
        cadModel="0402"
        manufacturerPartNumber="0402WGF1003TCE"
        supplierPartNumbers={{ jlcpcb: ["C25741"] }}
        pcbX="4mm"
        pcbY="-6mm"
        connections={{ pin1: "net.VOUT_3V3", pin2: "net.FB" }}
      />
      <resistor
        name="R5"
        resistance="22.1k"
        footprint="jlcpcb:C844504"
        cadModel="0402"
        manufacturerPartNumber="CRCW040222K1FKED"
        supplierPartNumbers={{ jlcpcb: ["C844504"] }}
        pcbX="8mm"
        pcbY="-6mm"
        connections={{ pin1: "net.FB", pin2: "net.GND" }}
      />

      <silkscreentext text="USB-C 5V IN" pcbX="-14mm" pcbY="10mm" fontSize="1mm" />
      <silkscreentext text="3V3 OUT" pcbX="12mm" pcbY="9mm" fontSize="1mm" />
      <silkscreentext text="U1 SY8089A1AAC" pcbX="-1mm" pcbY="-4mm" fontSize="0.8mm" />
    </schematicsheet>
  </board>
)
