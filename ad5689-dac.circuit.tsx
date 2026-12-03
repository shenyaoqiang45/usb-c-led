import { Ad5689 } from "./components/Ad5689"

/**
 * Dual-channel 16-bit SPI DAC output module built on AD5689RARUZ.
 *
 * Design anchors (topology follows AR10 V1 sheet 7, single-device subset):
 * - AD5689RARUZ (JLCPCB C495345), TSSOP-16, internal 2.5V reference,
 *   dual 16-bit buffered voltage-output DAC, +/-2 LSB INL (B grade).
 * - GAIN tied to GND -> both outputs span 0..VREF = 0..2.5V.
 * - RSTSEL tied high via 1k -> power-up to midscale (1.25V).
 * - RESET held high via 1k -> asynchronous reset inactive.
 * - LDAC pulled high via 10k and exposed on J1 -> host may synchronise both
 *   channel updates by pulsing low; left high means SYNC edge updates directly.
 * - VDD and VLOGIC share the host 3.3V rail (VLOGIC is 1.62-5.5V tolerant).
 * - VREF is the internal 2.5V reference; 100nF local bypass per datasheet.
 * - Outputs: 100R series + 1nF to GND low-pass, then 1x3 header.
 * - J1 1x8 2.54mm: 1=3V3 2=GND 3=SYNC 4=SCLK 5=SDIN 6=SDO 7=LDAC 8=RESET.
 * - J2 1x3 2.54mm: 1=VOUTA 2=VOUTB 3=GND.
 * - All via drills 0.3mm / 0.4mm outer, matching JLCPCB free tier.
 *
 * Note on net naming: tscircuit auto-marks nets whose names start with "V"
 * as power symbols, which produces spurious KiCad ERC "unconnected power
 * symbol" errors. All nets are therefore given neutral names (PWR3V3/COM/...).
 */
export default () => (
  <board
    width="42mm"
    height="30mm"
    minTraceToHoleEdgeClearance="0.2mm"
    minTraceToPadEdgeClearance="0.2mm"
    minViaEdgeToPadEdgeClearance="0.2mm"
    minViaHoleEdgeToViaHoleEdgeClearance="0.3mm"
    pcbStyle={{ viaHoleDiameter: "0.3mm", viaPadDiameter: "0.4mm" }}
  >
    <schematicsheet name="Main" displayName="AD5689 Dual 16-bit SPI DAC">
      {/* Host digital / power interface */}
      <pinheader
        name="J1"
        pinCount={8}
        footprint="pinrow8_rows1_p2.54mm_id1mm_od1.5mm_male"
        pcbX="-16mm"
        pcbY="0mm"
        pcbRotation="90deg"
        showSilkscreenPinLabels
        pinLabels={{
          pin1: "PWR3V3",
          pin2: "COM",
          pin3: "SYNC",
          pin4: "SCLK",
          pin5: "SDIN",
          pin6: "SDO",
          pin7: "LDAC",
          pin8: "RESET",
        }}
        pinAttributes={{
          pin1: { providesPower: true },
          pin2: { providesGround: true },
        }}
        connections={{
          PWR3V3: "net.PWR3V3",
          COM: "net.COM",
          SYNC: "net.SYNC",
          SCLK: "net.SCLK",
          SDIN: "net.SDIN",
          SDO: "net.SDO",
          LDAC: "net.LDAC",
          RESET: "net.RESET",
        }}
      />

      {/* DAC core */}
      <Ad5689
        name="U1"
        pcbX="0mm"
        pcbY="0mm"
        connections={{
          VREF: "net.NREF",
          VOUTA: "net.DACA_RAW",
          VOUTB: "net.DACB_RAW",
          GND: "net.COM",
          VDD: "net.PWR3V3",
          SDO: "net.SDO",
          LDAC: "net.LDAC",
          GAIN: "net.COM",
          VLOGIC: "net.PWR3V3",
          SCLK: "net.SCLK",
          SYNC: "net.SYNC",
          SDIN: "net.SDIN",
          RESET: "net.RESET",
          RSTSEL: "net.RSTSEL",
        }}
      />

      {/* Internal reference bypass (2.5V, per datasheet) */}
      <capacitor
        name="C1"
        capacitance="100nF"
        footprint="0402"
        cadModel="0402"
        supplierPartNumbers={{ jlcpcb: ["C1525"] }}
        pcbX="-6mm"
        pcbY="-8mm"
        connections={{ pin1: "net.NREF", pin2: "net.COM" }}
      />

      {/* VDD bulk + local decoupling */}
      <capacitor
        name="C2"
        capacitance="10uF"
        footprint="0603"
        cadModel="0603"
        supplierPartNumbers={{ jlcpcb: ["C703081"] }}
        pcbX="-6mm"
        pcbY="-3mm"
        connections={{ pin1: "net.PWR3V3", pin2: "net.COM" }}
      />
      <capacitor
        name="C3"
        capacitance="100nF"
        footprint="0402"
        cadModel="0402"
        supplierPartNumbers={{ jlcpcb: ["C1525"] }}
        pcbX="-2mm"
        pcbY="-9mm"
        connections={{ pin1: "net.PWR3V3", pin2: "net.COM" }}
      />

      {/* RESET held inactive, RSTSEL high -> midscale on power-up, LDAC pull-up */}
      <resistor
        name="R1"
        resistance="1k"
        footprint="0402"
        cadModel="0402"
        supplierPartNumbers={{ jlcpcb: ["C25741"] }}
        pcbX="-10mm"
        pcbY="6mm"
        connections={{ pin1: "net.PWR3V3", pin2: "net.RESET" }}
      />
      <resistor
        name="R2"
        resistance="1k"
        footprint="0402"
        cadModel="0402"
        supplierPartNumbers={{ jlcpcb: ["C25741"] }}
        pcbX="-6mm"
        pcbY="6mm"
        connections={{ pin1: "net.PWR3V3", pin2: "net.RSTSEL" }}
      />
      <resistor
        name="R3"
        resistance="10k"
        footprint="0402"
        cadModel="0402"
        supplierPartNumbers={{ jlcpcb: ["C1700285"] }}
        pcbX="-2mm"
        pcbY="6mm"
        connections={{ pin1: "net.PWR3V3", pin2: "net.LDAC" }}
      />

      {/* Channel A output RC low-pass: 100R + 1nF */}
      <resistor
        name="R4"
        resistance="100"
        footprint="0402"
        cadModel="0402"
        supplierPartNumbers={{ jlcpcb: ["C25744"] }}
        pcbX="6mm"
        pcbY="4mm"
        connections={{ pin1: "net.DACA_RAW", pin2: "net.OUT_A" }}
      />
      <capacitor
        name="C4"
        capacitance="1nF"
        footprint="0402"
        cadModel="0402"
        supplierPartNumbers={{ jlcpcb: ["C3012374"] }}
        pcbX="10mm"
        pcbY="4mm"
        connections={{ pin1: "net.OUT_A", pin2: "net.COM" }}
      />

      {/* Channel B output RC low-pass: 100R + 1nF */}
      <resistor
        name="R5"
        resistance="100"
        footprint="0402"
        cadModel="0402"
        supplierPartNumbers={{ jlcpcb: ["C25744"] }}
        pcbX="6mm"
        pcbY="-4mm"
        connections={{ pin1: "net.DACB_RAW", pin2: "net.OUT_B" }}
      />
      <capacitor
        name="C5"
        capacitance="1nF"
        footprint="0402"
        cadModel="0402"
        supplierPartNumbers={{ jlcpcb: ["C3012374"] }}
        pcbX="10mm"
        pcbY="-4mm"
        connections={{ pin1: "net.OUT_B", pin2: "net.COM" }}
      />

      {/* Analog output header */}
      <pinheader
        name="J2"
        pinCount={3}
        footprint="pinrow3_rows1_p2.54mm_id1mm_od1.5mm_male"
        pcbX="16mm"
        pcbY="0mm"
        pcbRotation="90deg"
        showSilkscreenPinLabels
        pinLabels={{ pin1: "VOUTA", pin2: "VOUTB", pin3: "GND" }}
        connections={{
          VOUTA: "net.OUT_A",
          VOUTB: "net.OUT_B",
          GND: "net.COM",
        }}
      />

      <silkscreentext text="AD5689" pcbX="0mm" pcbY="10mm" fontSize="1.2mm" />
      <silkscreentext text="DUAL 16-bit DAC  0-2.5V" pcbX="0mm" pcbY="12mm" fontSize="0.8mm" />
    </schematicsheet>
  </board>
)
