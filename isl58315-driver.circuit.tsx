import { Isl58315 } from "./components/Isl58315"
import { Spx3819 } from "./components/Spx3819"

/**
 * ISL58315CRTZ triple laser-diode driver module, topology follows AR10 V1
 * sheet 9 (single-board extraction of the projector light-source driver).
 *
 * - U1 ISL58315CRTZ (TQFN-40 5x5mm, EP=pin41): three current-sink IOUT
 *   channels driving external laser cathodes; 15-bit DDR pixel bus + DCLK
 *   from FPGA, 3-wire serial (SEN/SCLK/SDIO) for register config.
 * - U2/U3/U4 SPX3819M5 adjustable LDOs generate laser anode rails from
 *   VCC_IN: B/G = 6.2V (120k/30k), R = 4.0V (68k/30k).
 * - IOUT1->LD_B-, IOUT2->LD_G-, IOUT3->LD_R- (AR10 sheet 9 assignment).
 * - CE/RTZ/LOWP pulled high, REST/MON/HTR/HTR_REF pulled low so no pin
 *   floats; NC left unconnected.
 * - J1 2x12: digital + rails; J2 1x6: laser anode/cathode pairs.
 * - Nets are neutral-named (PWR3V3/PWRIN/D1V8/COM/...) to avoid tscircuit
 *   auto power-symbol ERC errors on names beginning with "V".
 * - All vias 0.3mm drill / 0.4mm outer (JLCPCB free tier).
 */
export default () => (
  <board
    width="90mm"
    height="62mm"
    minTraceToHoleEdgeClearance="0.15mm"
    minTraceToPadEdgeClearance="0.15mm"
    minViaEdgeToPadEdgeClearance="0.15mm"
    minViaHoleEdgeToViaHoleEdgeClearance="0.3mm"
    pcbStyle={{ viaHoleDiameter: "0.3mm", viaPadDiameter: "0.4mm" }}
    minTraceWidth="0.15mm"
  >
    <schematicsheet name="Main" displayName="ISL58315 Triple Laser Driver">
      {/* Host digital + power interface */}
      {/* Host digital interface split by package side to relieve 0.4mm fanout */}
      <pinheader
        name="J1"
        pinCount={12}
        footprint="pinrow12_rows1_p2.54mm_id1mm_od1.5mm_male"
        pcbX="-32mm"
        pcbY="0mm"
        pcbRotation="90deg"
        showSilkscreenPinLabels
        pinLabels={{
          pin1: "PWR3V3", pin2: "COM",
          pin3: "D0", pin4: "D1", pin5: "D2", pin6: "D3",
          pin7: "D4", pin8: "D5", pin9: "D6", pin10: "D7",
          pin11: "D8", pin12: "D9",
        }}
        pinAttributes={{
          pin1: { providesPower: true },
          pin2: { providesGround: true },
        }}
        connections={{
          PWR3V3: "net.PWR3V3", COM: "net.COM",
          D0: "net.D0", D1: "net.D1", D2: "net.D2", D3: "net.D3",
          D4: "net.D4", D5: "net.D5", D6: "net.D6", D7: "net.D7",
          D8: "net.D8", D9: "net.D9",
        }}
      />

      {/* Bottom-side signals (QFN pin11-19, pin40) exit locally */}
      <pinheader
        name="J3"
        pinCount={8}
        footprint="pinrow8_rows1_p2.54mm_id1mm_od1.5mm_male"
        pcbX="-8mm"
        pcbY="-24mm"
        pcbRotation="0deg"
        showSilkscreenPinLabels
        pinLabels={{
          pin1: "D10", pin2: "D11", pin3: "D12", pin4: "D13",
          pin5: "D14", pin6: "PIXCLK", pin7: "CFG_SEN", pin8: "CFG_SCLK",
        }}
        connections={{
          D10: "net.D10", D11: "net.D11", D12: "net.D12",
          D13: "net.D13", D14: "net.D14", PIXCLK: "net.PIXCLK",
          CFG_SEN: "net.CFG_SEN", CFG_SCLK: "net.CFG_SCLK",
        }}
      />

      {/* Supply header near LDO bank */}
      <pinheader
        name="J4"
        pinCount={3}
        footprint="pinrow3_rows1_p2.54mm_id1mm_od1.5mm_male"
        pcbX="22mm"
        pcbY="-24mm"
        pcbRotation="0deg"
        showSilkscreenPinLabels
        pinLabels={{ pin1: "PWRIN", pin2: "D1V8", pin3: "COM" }}
        pinAttributes={{
          pin1: { providesPower: true },
          pin2: { providesPower: true },
        }}
        connections={{
          PWRIN: "net.PWRIN", D1V8: "net.D1V8", COM: "net.COM",
        }}
      />

      {/* CFG_SDIO escapes on top side with nearby straps */}
      <pinheader
        name="J5"
        pinCount={2}
        footprint="pinrow2_rows1_p2.54mm_id1mm_od1.5mm_male"
        pcbX="-8mm"
        pcbY="24mm"
        pcbRotation="0deg"
        showSilkscreenPinLabels
        pinLabels={{ pin1: "CFG_SDIO", pin2: "COM" }}
        connections={{ CFG_SDIO: "net.CFG_SDIO", COM: "net.COM" }}
      />

      {/* ISL58315 core */}
      <Isl58315
        name="U1"
        pcbX="-8mm"
        pcbY="0mm"
        connections={{
          D0: "net.D0", D1: "net.D1", D2: "net.D2", D3: "net.D3",
          D4: "net.D4", D5: "net.D5", D6: "net.D6", D7: "net.D7",
          D8: "net.D8", D9: "net.D9", D10: "net.D10", D11: "net.D11",
          D12: "net.D12", D13: "net.D13", D14: "net.D14",
          DCLK: "net.PIXCLK",
          ISDIO: "net.CFG_SDIO", ISCLK: "net.CFG_SCLK", ISEN: "net.CFG_SEN",
          ICE: "net.CE", RTZ: "net.RTZ", LOWP: "net.LOWP", REST: "net.REST",
          MON: "net.MON", HTR: "net.HTR", HTRREF: "net.HTRREF",
          VSS0: "net.COM", VSS1: "net.COM", VSS2: "net.COM",
          VSS3: "net.COM", VSS4: "net.COM", VSSA: "net.COM", GND: "net.COM",
          VDD0: "net.PWR3V3", VDD1: "net.PWR3V3", VDDA: "net.PWR3V3",
          VSL: "net.D1V8",
          IOUT1: "net.LD_BN", IOUT2: "net.LD_GN", IOUT3: "net.LD_RN",
        }}
      />

      {/* Control strapping: CE/RTZ/LOWP high, REST/MON/HTR/HTR_REF low */}
      <resistor name="R1" resistance="4.7k" footprint="0402" cadModel="0402" pcbX="0mm" pcbY="14mm" connections={{ pin1: "net.PWR3V3", pin2: "net.CE" }} />
      <resistor name="R2" resistance="4.7k" footprint="0402" cadModel="0402" pcbX="3mm" pcbY="14mm" connections={{ pin1: "net.PWR3V3", pin2: "net.RTZ" }} />
      <resistor name="R3" resistance="4.7k" footprint="0402" cadModel="0402" pcbX="6mm" pcbY="14mm" connections={{ pin1: "net.PWR3V3", pin2: "net.LOWP" }} />
      <resistor name="R4" resistance="10k" footprint="0402" cadModel="0402" pcbX="0mm" pcbY="-14mm" connections={{ pin1: "net.COM", pin2: "net.REST" }} />
      <resistor name="R5" resistance="10k" footprint="0402" cadModel="0402" pcbX="3mm" pcbY="-14mm" connections={{ pin1: "net.COM", pin2: "net.MON" }} />
      <resistor name="R6" resistance="10k" footprint="0402" cadModel="0402" pcbX="6mm" pcbY="-14mm" connections={{ pin1: "net.COM", pin2: "net.HTR" }} />
      <resistor name="R7" resistance="10k" footprint="0402" cadModel="0402" pcbX="9mm" pcbY="-14mm" connections={{ pin1: "net.COM", pin2: "net.HTRREF" }} />

      {/* Digital / analog rail decoupling */}
      <capacitor name="C1" capacitance="100nF" footprint="0402" cadModel="0402" supplierPartNumbers={{ jlcpcb: ["C1525"] }} pcbX="0mm" pcbY="7mm" connections={{ pin1: "net.PWR3V3", pin2: "net.COM" }} />
      <capacitor name="C2" capacitance="10uF" footprint="0603" cadModel="0603" supplierPartNumbers={{ jlcpcb: ["C703081"] }} pcbX="3mm" pcbY="7mm" connections={{ pin1: "net.PWR3V3", pin2: "net.COM" }} />
      <capacitor name="C3" capacitance="100nF" footprint="0402" cadModel="0402" supplierPartNumbers={{ jlcpcb: ["C1525"] }} pcbX="6mm" pcbY="7mm" connections={{ pin1: "net.PWR3V3", pin2: "net.COM" }} />
      <capacitor name="C4" capacitance="100nF" footprint="0402" cadModel="0402" supplierPartNumbers={{ jlcpcb: ["C1525"] }} pcbX="9mm" pcbY="7mm" connections={{ pin1: "net.D1V8", pin2: "net.COM" }} />

      {/* ============ Laser anode LDOs (AR10 U23/U24/U25) ============ */}
      {/* Blue: 120k/30k -> 6.2V */}
      <Spx3819 name="U2" pcbX="22mm" pcbY="-16mm" connections={{ IN: "net.PWRIN", GND: "net.COM", EN: "net.EN_B", ADJ: "net.ADJ_B", OUT: "net.LD_BP" }} />
      <resistor name="R8" resistance="120k" footprint="0402" cadModel="0402" pcbX="17mm" pcbY="-20mm" connections={{ pin1: "net.LD_BP", pin2: "net.ADJ_B" }} />
      <resistor name="R9" resistance="30k" footprint="0402" cadModel="0402" pcbX="17mm" pcbY="-13mm" connections={{ pin1: "net.ADJ_B", pin2: "net.COM" }} />
      <resistor name="R10" resistance="10k" footprint="0402" cadModel="0402" pcbX="27mm" pcbY="-20mm" connections={{ pin1: "net.PWRIN", pin2: "net.EN_B" }} />
      <capacitor name="C5" capacitance="10uF" footprint="0603" cadModel="0603" supplierPartNumbers={{ jlcpcb: ["C703081"] }} pcbX="17mm" pcbY="-16mm" connections={{ pin1: "net.PWRIN", pin2: "net.COM" }} />
      <capacitor name="C6" capacitance="10uF" footprint="0603" cadModel="0603" supplierPartNumbers={{ jlcpcb: ["C703081"] }} pcbX="28mm" pcbY="-16mm" connections={{ pin1: "net.LD_BP", pin2: "net.COM" }} />

      {/* Green: 120k/30k -> 6.2V */}
      <Spx3819 name="U3" pcbX="22mm" pcbY="0mm" connections={{ IN: "net.PWRIN", GND: "net.COM", EN: "net.EN_G", ADJ: "net.ADJ_G", OUT: "net.LD_GP" }} />
      <resistor name="R11" resistance="120k" footprint="0402" cadModel="0402" pcbX="17mm" pcbY="-4mm" connections={{ pin1: "net.LD_GP", pin2: "net.ADJ_G" }} />
      <resistor name="R12" resistance="30k" footprint="0402" cadModel="0402" pcbX="17mm" pcbY="3mm" connections={{ pin1: "net.ADJ_G", pin2: "net.COM" }} />
      <resistor name="R13" resistance="10k" footprint="0402" cadModel="0402" pcbX="27mm" pcbY="-4mm" connections={{ pin1: "net.PWRIN", pin2: "net.EN_G" }} />
      <capacitor name="C7" capacitance="10uF" footprint="0603" cadModel="0603" supplierPartNumbers={{ jlcpcb: ["C703081"] }} pcbX="17mm" pcbY="0mm" connections={{ pin1: "net.PWRIN", pin2: "net.COM" }} />
      <capacitor name="C8" capacitance="10uF" footprint="0603" cadModel="0603" supplierPartNumbers={{ jlcpcb: ["C703081"] }} pcbX="28mm" pcbY="0mm" connections={{ pin1: "net.LD_GP", pin2: "net.COM" }} />

      {/* Red: 68k/30k -> 4.0V */}
      <Spx3819 name="U4" pcbX="22mm" pcbY="16mm" connections={{ IN: "net.PWRIN", GND: "net.COM", EN: "net.EN_R", ADJ: "net.ADJ_R", OUT: "net.LD_RP" }} />
      <resistor name="R14" resistance="68k" footprint="0402" cadModel="0402" pcbX="17mm" pcbY="11mm" connections={{ pin1: "net.LD_RP", pin2: "net.ADJ_R" }} />
      <resistor name="R15" resistance="30k" footprint="0402" cadModel="0402" pcbX="17mm" pcbY="18mm" connections={{ pin1: "net.ADJ_R", pin2: "net.COM" }} />
      <resistor name="R16" resistance="10k" footprint="0402" cadModel="0402" pcbX="27mm" pcbY="11mm" connections={{ pin1: "net.PWRIN", pin2: "net.EN_R" }} />
      <capacitor name="C9" capacitance="10uF" footprint="0603" cadModel="0603" supplierPartNumbers={{ jlcpcb: ["C703081"] }} pcbX="17mm" pcbY="16mm" connections={{ pin1: "net.PWRIN", pin2: "net.COM" }} />
      <capacitor name="C10" capacitance="10uF" footprint="0603" cadModel="0603" supplierPartNumbers={{ jlcpcb: ["C703081"] }} pcbX="28mm" pcbY="16mm" connections={{ pin1: "net.LD_RP", pin2: "net.COM" }} />

      {/* Laser diode connector: three anode/cathode pairs */}
      <pinheader
        name="J2"
        pinCount={6}
        footprint="pinrow6_rows1_p2.54mm_id1mm_od1.5mm_male"
        pcbX="40mm"
        pcbY="0mm"
        pcbRotation="90deg"
        showSilkscreenPinLabels
        pinLabels={{ pin1: "LD_RP", pin2: "LD_RN", pin3: "LD_GP", pin4: "LD_GN", pin5: "LD_BP", pin6: "LD_BN" }}
        connections={{
          LD_RP: "net.LD_RP", LD_RN: "net.LD_RN",
          LD_GP: "net.LD_GP", LD_GN: "net.LD_GN",
          LD_BP: "net.LD_BP", LD_BN: "net.LD_BN",
        }}
      />

      <silkscreentext text="ISL58315 TRIPLE LD DRIVER" pcbX="0mm" pcbY="26mm" fontSize="1.2mm" />
      <silkscreentext text="ANODE R4.0V G6.2V B6.2V" pcbX="0mm" pcbY="28mm" fontSize="0.9mm" />
    </schematicsheet>
  </board>
)
