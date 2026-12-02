import { SmdUsbC } from "./components/SmdUsbC"
import { Ch340c } from "./components/Ch340c"
import { Me6211A33 } from "./components/Me6211A33"
import { Usblc6_2p6 } from "./components/Usblc6_2p6"

/**
 * USB-C to 3.3V TTL UART bridge.
 *
 * Design anchors:
 * - USB-C receptacle with CC1/CC2 5.1k Rd requests 5V default current.
 * - D1 USBLC6-2P6 clamps D+/D-/VBUS; both USB-C orientation pairs are tied
 *   together so the cable can be inserted either way.
 * - U2 ME6211A33M3G-N LDO converts VBUS 5V to a 3.3V rail.
 * - U1 CH340C runs from 3.3V with V3 tied to VCC, so TXD/RXD/DTR/RTS are
 *   3.3V TTL; R232 is tied low for non-inverted UART.
 * - R3/R4 are 1k series resistors on TXD/RXD to limit contention current
 *   if the MCU/FPGA is powered while this bridge is not.
 * - J2 pinout: 1=3V3(ref) 2=GND 3=TXD 4=RXD 5=DTR# 6=RTS#.
 */
export default () => (
  <board
    width="44mm"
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
    <schematicsheet name="Main" displayName="USB-C to 3V3 TTL UART">
      {/* USB-C receptacle: both orientation pairs wired, SBU unused. */}
      <SmdUsbC
        name="J1"
        pcbX="-17mm"
        pcbY="0mm"
        pcbRotation="-90deg"
        noConnect={["SBU1", "SBU2"]}
        pinAttributes={{
          VBUS_A9: { providesPower: true, providesVoltage: "5V" },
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
          DP1: "net.USB_DP",
          DP2: "net.USB_DP",
          DM1: "net.USB_DM",
          DM2: "net.USB_DM",
        }}
      />
      <resistor
        name="R1"
        resistance="5.1k"
        footprint="jlcpcb:C25905"
        cadModel="0402"
        manufacturerPartNumber="0402WGF5101TCE"
        supplierPartNumbers={{ jlcpcb: ["C25905"] }}
        pcbX="-12mm"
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
        pcbX="-9mm"
        pcbY="8mm"
        connections={{ pin1: "net.CC2", pin2: "net.GND" }}
      />

      {/* USB input bulk cap and ESD clamp. */}
      <capacitor
        name="C1"
        capacitance="10uF"
        footprint="jlcpcb:C15850"
        cadModel="0805"
        manufacturerPartNumber="CL21A106KAYNNNE"
        supplierPartNumbers={{ jlcpcb: ["C15850"] }}
        pcbX="-9mm"
        pcbY="4mm"
        connections={{ pin1: "net.VBUS", pin2: "net.GND" }}
      />
      <Usblc6_2p6
        name="D1"
        pcbX="-11mm"
        pcbY="0mm"
        connections={{
          O11: "net.USB_DP",
          O12: "net.USB_DP",
          O21: "net.USB_DM",
          O22: "net.USB_DM",
          VBUS: "net.VBUS",
          GND: "net.GND",
        }}
      />

      {/* 5V -> 3.3V LDO and its decoupling. */}
      <Me6211A33
        name="U2"
        pcbX="-8mm"
        pcbY="-5mm"
        connections={{
          VIN: "net.VBUS",
          VSS: "net.GND",
          VOUT: "net.VCC_3V3",
        }}
      />
      <capacitor
        name="C2"
        capacitance="10uF"
        footprint="jlcpcb:C15850"
        cadModel="0805"
        manufacturerPartNumber="CL21A106KAYNNNE"
        supplierPartNumbers={{ jlcpcb: ["C15850"] }}
        pcbX="-5mm"
        pcbY="-8mm"
        connections={{ pin1: "net.VCC_3V3", pin2: "net.GND" }}
      />
      <capacitor
        name="C3"
        capacitance="100nF"
        footprint="jlcpcb:C1525"
        cadModel="0402"
        manufacturerPartNumber="CL05B104KO5NNNC"
        supplierPartNumbers={{ jlcpcb: ["C1525"] }}
        pcbX="2mm"
        pcbY="8mm"
        connections={{ pin1: "net.VCC_3V3", pin2: "net.GND" }}
      />

      {/* CH340C: internal oscillator, 3.3V IO, no external crystal. */}
      <Ch340c
        name="U1"
        pcbX="-1mm"
        pcbY="0mm"
        noConnect={["NC", "OUT", "CTS", "DSR", "RI", "DCD"]}
        connections={{
          GND: "net.GND",
          VCC: "net.VCC_3V3",
          V3: "net.VCC_3V3",
          UDP: "net.USB_DP",
          UDM: "net.USB_DM",
          TXD: "net.UART_TXD_CH",
          RXD: "net.UART_RXD_CH",
          DTR: "net.UART_DTR",
          RTS: "net.UART_RTS",
          R232: "net.GND",
        }}
      />

      {/* Series protection resistors isolate a powered-down MCU/FPGA. */}
      <resistor
        name="R3"
        resistance="1k"
        footprint="jlcpcb:C1700285"
        cadModel="0402"
        manufacturerPartNumber="MCS04020D1001BE000"
        supplierPartNumbers={{ jlcpcb: ["C1700285"] }}
        pcbX="5mm"
        pcbY="3mm"
        connections={{ pin1: "net.UART_TXD_CH", pin2: "net.UART_TXD" }}
      />
      <resistor
        name="R4"
        resistance="1k"
        footprint="jlcpcb:C1700285"
        cadModel="0402"
        manufacturerPartNumber="MCS04020D1001BE000"
        supplierPartNumbers={{ jlcpcb: ["C1700285"] }}
        pcbX="5mm"
        pcbY="-3mm"
        connections={{ pin1: "net.UART_RXD_CH", pin2: "net.UART_RXD" }}
      />

      {/* MCU / FPGA side: 1x6 2.54mm TTL UART header. */}
      <pinheader
        name="J2"
        pinCount={6}
        footprint="pinrow6_rows1_p2.54mm_id1mm_od1.5mm_male"
        pcbX="16mm"
        pcbY="0mm"
        pcbRotation="90deg"
        showSilkscreenPinLabels
        pinLabels={{
          pin1: "3V3",
          pin2: "GND",
          pin3: "TXD",
          pin4: "RXD",
          pin5: "DTR",
          pin6: "RTS",
        }}
        connections={{
          "3V3": "net.VCC_3V3",
          GND: "net.GND",
          TXD: "net.UART_TXD",
          RXD: "net.UART_RXD",
          DTR: "net.UART_DTR",
          RTS: "net.UART_RTS",
        }}
      />

      <silkscreentext text="USB-C" pcbX="-17mm" pcbY="9mm" fontSize="1mm" />
      <silkscreentext text="CH340C 3V3 TTL" pcbX="-1mm" pcbY="-7mm" fontSize="0.8mm" />
      <silkscreentext text="1 3V3 / 2 GND / 3 TXD / 4 RXD / 5 DTR / 6 RTS" pcbX="11mm" pcbY="9mm" fontSize="0.6mm" />
    </schematicsheet>
  </board>
)
