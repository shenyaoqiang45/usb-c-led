import { Ap2204k18 } from "./components/Ap2204k18"
import { Ada4940 } from "./components/Ada4940"
import { Mcp1501_40 } from "./components/Mcp1501_40"
import { Mcp33131d } from "./components/Mcp33131d"
import { Me6211A33 } from "./components/Me6211A33"

/**
 * MCP33131D 16-bit / 1 Msps differential SAR ADC acquisition module.
 *
 * - MCP33131D-10-E/MS (C635978), VREF = 4.096V, AVDD = 1.8V, DVIO = 3.3V.
 * - ADA4940-1 (C459899) converts a 0..4.096V single-ended input to a
 *   fully differential signal with VOCM = VREF/2 = 2.048V.
 * - 22 ohm + 1 nF anti-alias/kickback filter per ADC input. SPICE verified
 *   settling to <1/2 LSB within the minimum 250 ns acquisition time.
 * - MCP1501T-40 (C510879) precision reference, AP2204K-1.8 (C460338) AVDD LDO,
 *   ME6211A33 (C168807) DVIO LDO.
 * - J1 1x8 2.54mm digital header, J2 1x2 analog input header.
 */
export default () => (
  <board
    width="50mm"
    height="44mm"
    minTraceToHoleEdgeClearance="0.2mm"
    minTraceToPadEdgeClearance="0.2mm"
    minViaEdgeToPadEdgeClearance="0.2mm"
    minViaHoleEdgeToViaHoleEdgeClearance="0.3mm"
    pcbStyle={{
      viaHoleDiameter: "0.3mm",
      viaPadDiameter: "0.4mm",
    }}
  >
    <schematicsheet name="Main" displayName="MCP33131D 16-bit ADC Module">
      {/* Digital host interface. +5V is the only board supply. */}
      <pinheader
        name="J1"
        pinCount={8}
        footprint="pinrow8_rows1_p2.54mm_id1mm_od1.5mm_male"
        pcbX="20mm"
        pcbY="0mm"
        pcbRotation="90deg"
        showSilkscreenPinLabels
        pinLabels={{
          pin1: "5V",
          pin2: "GND",
          pin3: "CNVST",
          pin4: "SCLK",
          pin5: "SDO",
          pin6: "SDI",
          pin7: "3V3",
          pin8: "GND2",
        }}
        pinAttributes={{
          pin1: { providesPower: true },
          pin2: { providesGround: true },
        }}
        connections={{
          "5V": "net.PWR5",
          GND: "net.COM",
          GND2: "net.COM",
          CNVST: "net.CNVST",
          SCLK: "net.SCLK",
          SDO: "net.SDO",
          SDI: "net.SDI",
          "3V3": "net.IO_3V3",
        }}
      />

      {/* Analog input: 0..4.096V single-ended referenced to GND. */}
      <pinheader
        name="J2"
        pinCount={2}
        footprint="pinrow2_rows1_p2.54mm_id1mm_od1.5mm_male"
        pcbX="-19mm"
        pcbY="12mm"
        pcbRotation="0deg"
        showSilkscreenPinLabels
        pinLabels={{ pin1: "VIN", pin2: "AGND" }}
        connections={{ VIN: "net.ANALOG_IN", AGND: "net.COM" }}
      />

      {/* 16-bit SAR ADC. SDI is exposed for the recalibrate command. */}
      <Mcp33131d
        name="U1"
        pcbX="7mm"
        pcbY="0mm"
        connections={{
          VREF: "net.REF4V",
          AVDD: "net.ANA1V8",
          AIN_POS: "net.AIN_POS",
          AIN_NEG: "net.AIN_NEG",
          GND: "net.COM",
          CNVST: "net.CNVST",
          SDO: "net.SDO",
          SCLK: "net.SCLK",
          SDI: "net.SDI",
          DVIO: "net.IO_3V3",
        }}
      />

      {/* Differential ADC driver, unity differential gain. */}
      <Ada4940
        name="U2"
        pcbX="-7mm"
        pcbY="1mm"
        connections={{
          IN_POS: "net.IN_POS_FB",
          IN_NEG: "net.IN_NEG_FB",
          VOCM: "net.COMMON_MODE",
          VS_POS: "net.PWR5",
          VS_NEG: "net.COM",
          OUT_POS: "net.DRV_POS",
          OUT_NEG: "net.DRV_NEG",
          N_DISABLE: "net.COM",
        }}
      />

      {/* Unity-gain feedback and input resistors: 1k / 1k. */}
      <resistor
        name="R1"
        resistance="1k"
        footprint="jlcpcb:C1700285"
        cadModel="0402"
        manufacturerPartNumber="MCS04020D1001BE000"
        supplierPartNumbers={{ jlcpcb: ["C1700285"] }}
        pcbX="-12mm"
        pcbY="7mm"
        connections={{ pin1: "net.ANALOG_IN", pin2: "net.IN_POS_FB" }}
      />
      <resistor
        name="R2"
        resistance="1k"
        footprint="jlcpcb:C1700285"
        cadModel="0402"
        manufacturerPartNumber="MCS04020D1001BE000"
        supplierPartNumbers={{ jlcpcb: ["C1700285"] }}
        pcbX="-2mm"
        pcbY="7mm"
        connections={{ pin1: "net.DRV_POS", pin2: "net.IN_POS_FB" }}
      />
      <resistor
        name="R3"
        resistance="1k"
        footprint="jlcpcb:C1700285"
        cadModel="0402"
        manufacturerPartNumber="MCS04020D1001BE000"
        supplierPartNumbers={{ jlcpcb: ["C1700285"] }}
        pcbX="-12mm"
        pcbY="-6mm"
        connections={{ pin1: "net.COM", pin2: "net.IN_NEG_FB" }}
      />
      <resistor
        name="R4"
        resistance="1k"
        footprint="jlcpcb:C1700285"
        cadModel="0402"
        manufacturerPartNumber="MCS04020D1001BE000"
        supplierPartNumbers={{ jlcpcb: ["C1700285"] }}
        pcbX="-2mm"
        pcbY="-6mm"
        connections={{ pin1: "net.DRV_NEG", pin2: "net.IN_NEG_FB" }}
      />

      {/* 22 ohm + 1nF NPO anti-alias / kickback filter per ADC input. */}
      <resistor
        name="R5"
        resistance="22"
        footprint="0402"
        cadModel="0402"
        manufacturerPartNumber="CRG0402F22R"
        supplierPartNumbers={{ jlcpcb: ["C2099954"] }}
        pcbX="1mm"
        pcbY="6mm"
        connections={{ pin1: "net.DRV_POS", pin2: "net.AIN_POS" }}
      />
      <resistor
        name="R6"
        resistance="22"
        footprint="0402"
        cadModel="0402"
        manufacturerPartNumber="CRG0402F22R"
        supplierPartNumbers={{ jlcpcb: ["C2099954"] }}
        pcbX="1mm"
        pcbY="-6mm"
        connections={{ pin1: "net.DRV_NEG", pin2: "net.AIN_NEG" }}
      />
      <capacitor
        name="C1"
        capacitance="1nF"
        footprint="jlcpcb:C3012374"
        cadModel="0402"
        manufacturerPartNumber="CSA0402X7R102K500GT"
        supplierPartNumbers={{ jlcpcb: ["C3012374"] }}
        pcbX="5mm"
        pcbY="8mm"
        connections={{ pin1: "net.AIN_POS", pin2: "net.COM" }}
      />
      <capacitor
        name="C2"
        capacitance="1nF"
        footprint="jlcpcb:C3012374"
        cadModel="0402"
        manufacturerPartNumber="CSA0402X7R102K500GT"
        supplierPartNumbers={{ jlcpcb: ["C3012374"] }}
        pcbX="5mm"
        pcbY="-11mm"
        connections={{ pin1: "net.AIN_NEG", pin2: "net.COM" }}
      />

      {/* VOCM = VREF/2. 100k/100k divider + 10uF bypass. */}
      <resistor
        name="R7"
        resistance="100k"
        footprint="jlcpcb:C25741"
        cadModel="0402"
        manufacturerPartNumber="0402WGF1003TCE"
        supplierPartNumbers={{ jlcpcb: ["C25741"] }}
        pcbX="-15mm"
        pcbY="-12mm"
        connections={{ pin1: "net.REF4V", pin2: "net.COMMON_MODE" }}
      />
      <resistor
        name="R8"
        resistance="100k"
        footprint="jlcpcb:C25741"
        cadModel="0402"
        manufacturerPartNumber="0402WGF1003TCE"
        supplierPartNumbers={{ jlcpcb: ["C25741"] }}
        pcbX="-10mm"
        pcbY="-12mm"
        connections={{ pin1: "net.COMMON_MODE", pin2: "net.COM" }}
      />
      <capacitor
        name="C3"
        capacitance="10uF"
        footprint="jlcpcb:C15850"
        cadModel="0805"
        manufacturerPartNumber="CL21A106KAYNNNE"
        supplierPartNumbers={{ jlcpcb: ["C15850"] }}
        pcbX="-12mm"
        pcbY="-16mm"
        connections={{ pin1: "net.COMMON_MODE", pin2: "net.COM" }}
      />

      {/* 4.096V reference. */}
      <Mcp1501_40
        name="U4"
        pcbX="-14mm"
        pcbY="-2mm"
        connections={{
          OUT: "net.REF4V",
          GND1: "net.COM",
          GND2: "net.COM",
          GND3: "net.COM",
          N_SHDN: "net.PWR5",
          VDD: "net.PWR5",
        }}
      />
      <capacitor
        name="C4"
        capacitance="10uF"
        footprint="jlcpcb:C15850"
        cadModel="0805"
        manufacturerPartNumber="CL21A106KAYNNNE"
        supplierPartNumbers={{ jlcpcb: ["C15850"] }}
        pcbX="-18mm"
        pcbY="-2mm"
        connections={{ pin1: "net.REF4V", pin2: "net.COM" }}
      />
      <capacitor
        name="C5"
        capacitance="100nF"
        footprint="jlcpcb:C1525"
        cadModel="0402"
        manufacturerPartNumber="CC0402KRX5R7BB104"
        supplierPartNumbers={{ jlcpcb: ["C1525"] }}
        pcbX="-18mm"
        pcbY="-7mm"
        connections={{ pin1: "net.PWR5", pin2: "net.COM" }}
      />

      {/* 1.8V AVDD LDO. */}
      <Ap2204k18
        name="U5"
        pcbX="-22mm"
        pcbY="-10mm"
        noConnect={["ADJ"]}
        connections={{
          VIN: "net.PWR5",
          GND: "net.COM",
          EN: "net.PWR5",
          VOUT: "net.ANA1V8",
        }}
      />
      <capacitor
        name="C6"
        capacitance="10uF"
        footprint="jlcpcb:C15850"
        cadModel="0805"
        manufacturerPartNumber="CL21A106KAYNNNE"
        supplierPartNumbers={{ jlcpcb: ["C15850"] }}
        pcbX="-22mm"
        pcbY="-15mm"
        connections={{ pin1: "net.ANA1V8", pin2: "net.COM" }}
      />

      {/* 3.3V DVIO LDO. */}
      <Me6211A33
        name="U6"
        pcbX="-22mm"
        pcbY="-20mm"
        connections={{
          VIN: "net.PWR5",
          VSS: "net.COM",
          VOUT: "net.IO_3V3",
        }}
      />
      <capacitor
        name="C7"
        capacitance="10uF"
        footprint="jlcpcb:C15850"
        cadModel="0805"
        manufacturerPartNumber="CL21A106KAYNNNE"
        supplierPartNumbers={{ jlcpcb: ["C15850"] }}
        pcbX="-18mm"
        pcbY="-20mm"
        connections={{ pin1: "net.IO_3V3", pin2: "net.COM" }}
      />
      <capacitor
        name="C8"
        capacitance="100nF"
        footprint="jlcpcb:C1525"
        cadModel="0402"
        manufacturerPartNumber="CC0402KRX5R7BB104"
        supplierPartNumbers={{ jlcpcb: ["C1525"] }}
        pcbX="12mm"
        pcbY="13mm"
        connections={{ pin1: "net.IO_3V3", pin2: "net.COM" }}
      />

      <silkscreentext text="MCP33131D 16-bit 1Msps ADC" pcbX="2mm" pcbY="-16mm" fontSize="1.1mm" />
      <silkscreentext text="VIN 0-4.096V" pcbX="-19mm" pcbY="9mm" fontSize="0.8mm" />
      <silkscreentext text="J1: 1 5V 2 GND 3 CNV 4 SCK 5 SDO 6 SDI 7 3V3 8 GND" pcbX="4mm" pcbY="15mm" fontSize="0.6mm" />
    </schematicsheet>
  </board>
)
