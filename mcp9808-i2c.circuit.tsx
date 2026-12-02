import { Mcp9808 } from "./components/Mcp9808"

/**
 * Standalone MCP9808 I2C temperature sensor module.
 *
 * Design anchors:
 * - MCP9808T-E/MS (JLCPCB C129490), MSOP-8, 2.7-5.5V, +/-0.5C, 13-bit.
 * - A2/A1/A0 tied to GND -> fixed 7-bit I2C address 0x18.
 * - SDA/SCL/ALERT are open-drain, each pulled up to VCC with 4.7k.
 * - 100nF decoupling at VDD.
 * - J1 1x5 2.54mm: 1=VCC 2=GND 3=SDA 4=SCL 5=ALERT.
 * - VCC is supplied by the host (3.3V or 5V); no onboard regulator.
 */
export default () => (
  <board
    width="26mm"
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
    <schematicsheet name="Main" displayName="MCP9808 I2C Temperature Sensor">
      {/* Host interface: 1x5 2.54mm header drives the bus supply. */}
      <pinheader
        name="J1"
        pinCount={5}
        footprint="pinrow5_rows1_p2.54mm_id1mm_od1.5mm_male"
        pcbX="9mm"
        pcbY="0mm"
        pcbRotation="90deg"
        showSilkscreenPinLabels
        pinLabels={{
          pin1: "VCC",
          pin2: "GND",
          pin3: "SDA",
          pin4: "SCL",
          pin5: "ALERT",
        }}
        pinAttributes={{
          pin1: { providesPower: true },
          pin2: { providesGround: true },
        }}
        connections={{
          VCC: "net.VCC",
          GND: "net.GND",
          SDA: "net.SDA",
          SCL: "net.SCL",
          ALERT: "net.ALERT",
        }}
      />

      {/* Temperature sensor. A2/A1/A0 = 0 selects I2C address 0x18. */}
      <Mcp9808
        name="U1"
        pcbX="-5mm"
        pcbY="0mm"
        connections={{
          SDA: "net.SDA",
          SCL: "net.SCL",
          ALERT: "net.ALERT",
          GND: "net.GND",
          A2: "net.GND",
          A1: "net.GND",
          A0: "net.GND",
          VDD: "net.VCC",
        }}
      />

      {/* Open-drain pull-ups: SDA, SCL and ALERT. */}
      <resistor
        name="R1"
        resistance="4.7k"
        footprint="jlcpcb:C2765614"
        cadModel="0402"
        manufacturerPartNumber="CQ02WGF4701TCE"
        supplierPartNumbers={{ jlcpcb: ["C2765614"] }}
        pcbX="3mm"
        pcbY="6mm"
        connections={{ pin1: "net.VCC", pin2: "net.SDA" }}
      />
      <resistor
        name="R2"
        resistance="4.7k"
        footprint="jlcpcb:C2765614"
        cadModel="0402"
        manufacturerPartNumber="CQ02WGF4701TCE"
        supplierPartNumbers={{ jlcpcb: ["C2765614"] }}
        pcbX="3mm"
        pcbY="3mm"
        connections={{ pin1: "net.VCC", pin2: "net.SCL" }}
      />
      <resistor
        name="R3"
        resistance="4.7k"
        footprint="jlcpcb:C2765614"
        cadModel="0402"
        manufacturerPartNumber="CQ02WGF4701TCE"
        supplierPartNumbers={{ jlcpcb: ["C2765614"] }}
        pcbX="3mm"
        pcbY="-6mm"
        connections={{ pin1: "net.VCC", pin2: "net.ALERT" }}
      />

      {/* Local decoupling at VDD. */}
      <capacitor
        name="C1"
        capacitance="100nF"
        footprint="jlcpcb:C1525"
        cadModel="0402"
        manufacturerPartNumber="CC0402KRX5R7BB104"
        supplierPartNumbers={{ jlcpcb: ["C1525"] }}
        pcbX="-5mm"
        pcbY="6mm"
        connections={{ pin1: "net.VCC", pin2: "net.GND" }}
      />

      <silkscreentext text="MCP9808" pcbX="-5mm" pcbY="-6mm" fontSize="1mm" />
      <silkscreentext text="I2C ADDR 0x18" pcbX="-5mm" pcbY="-8mm" fontSize="0.7mm" />
      <silkscreentext text="1 VCC / 2 GND / 3 SDA / 4 SCL / 5 ALERT" pcbX="0mm" pcbY="10mm" fontSize="0.6mm" />
    </schematicsheet>
  </board>
)
