import { Mcp6d11 } from "./components/Mcp6d11"
import { Mcp33131d } from "./components/Mcp33131d"

/**
 * MCP33131D 16-bit / 1 Msps SAR ADC acquisition module, MCP6D11 front end.
 *
 * Analog topology follows AR10 V1 sheet 8 (ground truth), single channel:
 * - MCP6D11-E/MG (C635245), Rf/Rg = 10k/3k -> gain 3.3333.
 * - VREF = 3.3V, AVDD = DVIO = 1.8V, VOCM = 1.65V (VREF/2).
 * - 33 ohm series to each ADC input, NO shunt capacitor (C100/C102 DNP).
 * - Regulated 3.3V / 1.8V rails come from the host through J1; LDOs and
 *   ferrites are omitted to keep the autorouter within its memory budget.
 * - Net names avoid a leading V so KiCad ERC does not invent power symbols.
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
    <schematicsheet name="Main" displayName="MCP33131D + MCP6D11 ADC Module">
      {/* Host interface: 3.3V analog supply and 1.8V digital IO supply. */}
      <pinheader
        name="J1"
        pinCount={8}
        footprint="pinrow8_rows1_p2.54mm_id1mm_od1.5mm_male"
        pcbX="20mm"
        pcbY="0mm"
        pcbRotation="90deg"
        showSilkscreenPinLabels
        pinLabels={{
          pin1: "3V3",
          pin2: "GND",
          pin3: "CNVST",
          pin4: "SCLK",
          pin5: "SDO",
          pin6: "SDI",
          pin7: "1V8",
          pin8: "GND2",
        }}
        pinAttributes={{
          pin1: { providesPower: true },
          pin2: { providesGround: true },
          pin7: { providesPower: true },
        }}
        connections={{
          "3V3": "net.PWR3V3",
          GND: "net.COM",
          GND2: "net.COM",
          CNVST: "net.CNVST",
          SCLK: "net.SCLK",
          SDO: "net.SDO",
          SDI: "net.SDI",
          "1V8": "net.IO_1V8",
        }}
      />

      {/* Analog input: +/-0.495V single-ended with gain 3.3333. */}
      <pinheader
        name="J2"
        pinCount={2}
        footprint="pinrow2_rows1_p2.54mm_id1mm_od1.5mm_male"
        pcbX="-19mm"
        pcbY="12mm"
        pcbRotation="0deg"
        showSilkscreenPinLabels
        pinLabels={{ pin1: "VIN", pin2: "AGND" }}
        connections={{ VIN: "net.ANALOG_IN", AGND: "net.AGND" }}
      />

      {/* 16-bit 1 Msps SAR ADC. */}
      <Mcp33131d
        name="U1"
        pcbX="7mm"
        pcbY="0mm"
        connections={{
          VREF: "net.PWR3V3",
          AVDD: "net.IO_1V8",
          AIN_POS: "net.AIN_POS",
          AIN_NEG: "net.AIN_NEG",
          GND: "net.COM",
          CNVST: "net.CNVST",
          SDO: "net.SDO",
          SCLK: "net.SCLK",
          SDI: "net.SDI",
          DVIO: "net.IO_1V8",
        }}
      />

      {/* MCP6D11 fully differential ADC driver, gain = 10k/3k. */}
      <Mcp6d11
        name="U2"
        pcbX="-7mm"
        pcbY="1mm"
        connections={{
          FB_NEG: "net.FB_NEG",
          IN_POS: "net.IN_POS",
          IN_NEG: "net.IN_NEG",
          FB_POS: "net.FB_POS",
          VDD1: "net.PWR3V3",
          VDD2: "net.PWR3V3",
          VDD3: "net.PWR3V3",
          VDD4: "net.PWR3V3",
          VOCM: "net.COMMON_MODE",
          OUT_POS: "net.DRV_POS",
          OUT_NEG: "net.DRV_NEG",
          N_PD: "net.COM",
          VSS3: "net.COM",
          VSS1: "net.COM",
          VSS2: "net.COM",
          VSS4: "net.COM",
          EP: "net.COM",
        }}
      />

      {/* Rf = 10k, Rg = 3k -> differential gain 3.3333. */}
      <resistor
        name="R1"
        resistance="3k"
        footprint="0402"
        cadModel="0402"
        manufacturerPartNumber="CRCW04023K00FKED"
        supplierPartNumbers={{ jlcpcb: ["C191823"] }}
        pcbX="-13mm"
        pcbY="7mm"
        connections={{ pin1: "net.ANALOG_IN", pin2: "net.IN_POS" }}
      />
      <resistor
        name="R2"
        resistance="10k"
        footprint="0402"
        cadModel="0402"
        manufacturerPartNumber="MCS04020D1002BE000"
        supplierPartNumbers={{ jlcpcb: ["C1700285"] }}
        pcbX="-2mm"
        pcbY="7mm"
        connections={{ pin1: "net.DRV_POS", pin2: "net.FB_POS" }}
      />
      <resistor
        name="R3"
        resistance="3k"
        footprint="0402"
        cadModel="0402"
        manufacturerPartNumber="CRCW04023K00FKED"
        supplierPartNumbers={{ jlcpcb: ["C191823"] }}
        pcbX="-13mm"
        pcbY="-6mm"
        connections={{ pin1: "net.COM", pin2: "net.IN_NEG" }}
      />
      <resistor
        name="R4"
        resistance="10k"
        footprint="0402"
        cadModel="0402"
        manufacturerPartNumber="MCS04020D1002BE000"
        supplierPartNumbers={{ jlcpcb: ["C1700285"] }}
        pcbX="-2mm"
        pcbY="-6mm"
        connections={{ pin1: "net.DRV_NEG", pin2: "net.FB_NEG" }}
      />

      {/* Ground-truth output filter: 33 ohm only; C100/C102 stay DNP. */}
      <resistor
        name="R5"
        resistance="33"
        footprint="0402"
        cadModel="0402"
        manufacturerPartNumber="RC0402FR-0733RL"
        supplierPartNumbers={{ jlcpcb: ["C25744"] }}
        pcbX="1mm"
        pcbY="6mm"
        connections={{ pin1: "net.DRV_POS", pin2: "net.AIN_POS" }}
      />
      <resistor
        name="R6"
        resistance="33"
        footprint="0402"
        cadModel="0402"
        manufacturerPartNumber="RC0402FR-0733RL"
        supplierPartNumbers={{ jlcpcb: ["C25744"] }}
        pcbX="1mm"
        pcbY="-6mm"
        connections={{ pin1: "net.DRV_NEG", pin2: "net.AIN_NEG" }}
      />

      {/* VOCM = 10k/10k divider from 3.3V -> 1.65V, 1uF bypass. */}
      <resistor
        name="R7"
        resistance="10k"
        footprint="0402"
        cadModel="0402"
        manufacturerPartNumber="MCS04020D1002BE000"
        supplierPartNumbers={{ jlcpcb: ["C1700285"] }}
        pcbX="-16mm"
        pcbY="-12mm"
        connections={{ pin1: "net.PWR3V3", pin2: "net.COMMON_MODE" }}
      />
      <resistor
        name="R8"
        resistance="10k"
        footprint="0402"
        cadModel="0402"
        manufacturerPartNumber="MCS04020D1002BE000"
        supplierPartNumbers={{ jlcpcb: ["C1700285"] }}
        pcbX="-11mm"
        pcbY="-12mm"
        connections={{ pin1: "net.COMMON_MODE", pin2: "net.COM" }}
      />
      <capacitor
        name="C1"
        capacitance="1uF"
        footprint="0402"
        cadModel="0402"
        manufacturerPartNumber="TCC0402X5R105K6R3AT"
        supplierPartNumbers={{ jlcpcb: ["C380294"] }}
        pcbX="-13mm"
        pcbY="-16mm"
        connections={{ pin1: "net.COMMON_MODE", pin2: "net.COM" }}
      />

      {/* Local decoupling. */}
      <capacitor
        name="C2"
        capacitance="100nF"
        footprint="jlcpcb:C1525"
        cadModel="0402"
        manufacturerPartNumber="CC0402KRX5R7BB104"
        supplierPartNumbers={{ jlcpcb: ["C1525"] }}
        pcbX="-7mm"
        pcbY="-3mm"
        connections={{ pin1: "net.PWR3V3", pin2: "net.COM" }}
      />
      <capacitor
        name="C3"
        capacitance="100nF"
        footprint="jlcpcb:C1525"
        cadModel="0402"
        manufacturerPartNumber="CC0402KRX5R7BB104"
        supplierPartNumbers={{ jlcpcb: ["C1525"] }}
        pcbX="14mm"
        pcbY="-6mm"
        connections={{ pin1: "net.IO_1V8", pin2: "net.COM" }}
      />
      <capacitor
        name="C4"
        capacitance="100nF"
        footprint="jlcpcb:C1525"
        cadModel="0402"
        manufacturerPartNumber="CC0402KRX5R7BB104"
        supplierPartNumbers={{ jlcpcb: ["C1525"] }}
        pcbX="12mm"
        pcbY="-12mm"
        connections={{ pin1: "net.PWR3V3", pin2: "net.COM" }}
      />

      {/* Analog ground returns to digital ground at one point. */}
      <resistor
        name="R9"
        resistance="0"
        footprint="0402"
        cadModel="0402"
        pinAttributes={{ pin1: { providesGround: true } }}
        pcbX="-19mm"
        pcbY="8mm"
        connections={{ pin1: "net.AGND", pin2: "net.COM" }}
      />

      <silkscreentext text="MCP33131D + MCP6D11 16bit 1Msps" pcbX="2mm" pcbY="-16mm" fontSize="1mm" />
      <silkscreentext text="VIN +/-0.495V (G=3.33)" pcbX="-19mm" pcbY="14mm" fontSize="0.8mm" />
      <silkscreentext text="C100/C102 DNP: 33R only" pcbX="4mm" pcbY="9mm" fontSize="0.7mm" />
      <silkscreentext text="J1: 1 3V3 2 GND 3 CNV 4 SCK 5 SDO 6 SDI 7 1V8 8 GND" pcbX="4mm" pcbY="15mm" fontSize="0.6mm" />
    </schematicsheet>
  </board>
)
