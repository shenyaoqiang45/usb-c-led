import type { ChipProps } from "@tscircuit/props"

const pinLabels = {
  pin1: ["FB_NEG"],
  pin2: ["IN_POS"],
  pin3: ["IN_NEG"],
  pin4: ["FB_POS"],
  pin5: ["VDD1"],
  pin6: ["VDD2"],
  pin7: ["VDD3"],
  pin8: ["VDD4"],
  pin9: ["VOCM"],
  pin10: ["OUT_POS"],
  pin11: ["OUT_NEG"],
  pin12: ["N_PD"],
  pin13: ["VSS3"],
  pin14: ["VSS1"],
  pin15: ["VSS2"],
  pin16: ["VSS4"],
  pin17: ["EP"]
} as const

const pinAttributes = {
  pin13: { requiresGround: true },
  pin14: { requiresGround: true },
  pin15: { requiresGround: true },
  pin16: { requiresGround: true }
} as const

/** MCP6D11-E/MG, QFN-16-3x3mm EP (JLCPCB C635245). */
export const Mcp6d11 = (props: ChipProps<typeof pinLabels>) => {
  return (
    <chip
      pinLabels={pinLabels}
      pinAttributes={pinAttributes}
      supplierPartNumbers={{
  "jlcpcb": [
    "C635245"
  ]
}}
      manufacturerPartNumber="MCP6D11-E/MG"
      footprint={<footprint>
        <smtpad portHints={["pin1"]} points={[{x: "-1.829943mm", y: "0.8900668mm"}, {x: "-1.0644378mm", y: "0.8900668mm"}, {x: "-0.924433mm", y: "0.750062mm"}, {x: "-0.924941mm", y: "0.6100572mm"}, {x: "-1.829943mm", y: "0.6100572mm"}]} shape="polygon" />
<smtpad portHints={["pin2"]} pcbX="-1.377442mm" pcbY="0.249936mm" width="0.905002mm" height="0.2800096mm" shape="rect" />
<smtpad portHints={["pin3"]} pcbX="-1.377442mm" pcbY="-0.249936mm" width="0.905002mm" height="0.2800096mm" shape="rect" />
<smtpad portHints={["pin5"]} points={[{x: "-0.8900668mm", y: "-1.0644378mm"}, {x: "-0.750062mm", y: "-0.924433mm"}, {x: "-0.6100572mm", y: "-0.924941mm"}, {x: "-0.6100572mm", y: "-1.829943mm"}, {x: "-0.8900668mm", y: "-1.829943mm"}]} shape="polygon" />
<smtpad portHints={["pin6"]} pcbX="-0.249936mm" pcbY="-1.377442mm" width="0.2800096mm" height="0.905002mm" shape="rect" />
<smtpad portHints={["pin7"]} pcbX="0.249936mm" pcbY="-1.377442mm" width="0.2800096mm" height="0.905002mm" shape="rect" />
<smtpad portHints={["pin10"]} pcbX="1.377442mm" pcbY="-0.249936mm" width="0.905002mm" height="0.2800096mm" shape="rect" />
<smtpad portHints={["pin11"]} pcbX="1.377442mm" pcbY="0.249936mm" width="0.905002mm" height="0.2800096mm" shape="rect" />
<smtpad portHints={["pin14"]} pcbX="0.249936mm" pcbY="1.377442mm" width="0.2800096mm" height="0.905002mm" shape="rect" />
<smtpad portHints={["pin15"]} pcbX="-0.249936mm" pcbY="1.377442mm" width="0.2800096mm" height="0.905002mm" shape="rect" />
<smtpad portHints={["pin17"]} pcbX="0mm" pcbY="0mm" width="1.0999978mm" height="1.0999978mm" shape="rect" />
<smtpad portHints={["pin4"]} points={[{x: "-1.829943mm", y: "-0.8900668mm"}, {x: "-1.0644378mm", y: "-0.8900668mm"}, {x: "-0.924433mm", y: "-0.750062mm"}, {x: "-0.924941mm", y: "-0.6100572mm"}, {x: "-1.829943mm", y: "-0.6100572mm"}]} shape="polygon" />
<smtpad portHints={["pin9"]} points={[{x: "1.829943mm", y: "-0.8900668mm"}, {x: "1.0644378mm", y: "-0.8900668mm"}, {x: "0.924433mm", y: "-0.750062mm"}, {x: "0.924941mm", y: "-0.6100572mm"}, {x: "1.829943mm", y: "-0.6100572mm"}]} shape="polygon" />
<smtpad portHints={["pin12"]} points={[{x: "1.829943mm", y: "0.8900668mm"}, {x: "1.0644378mm", y: "0.8900668mm"}, {x: "0.924433mm", y: "0.750062mm"}, {x: "0.924941mm", y: "0.6100572mm"}, {x: "1.829943mm", y: "0.6100572mm"}]} shape="polygon" />
<smtpad portHints={["pin8"]} points={[{x: "0.8900668mm", y: "-1.0644378mm"}, {x: "0.750062mm", y: "-0.924433mm"}, {x: "0.6100572mm", y: "-0.924941mm"}, {x: "0.6100572mm", y: "-1.829943mm"}, {x: "0.8900668mm", y: "-1.829943mm"}]} shape="polygon" />
<smtpad portHints={["pin13"]} points={[{x: "0.8900668mm", y: "1.0644378mm"}, {x: "0.750062mm", y: "0.924433mm"}, {x: "0.6100572mm", y: "0.924941mm"}, {x: "0.6100572mm", y: "1.829943mm"}, {x: "0.8900668mm", y: "1.829943mm"}]} shape="polygon" />
<smtpad portHints={["pin16"]} points={[{x: "-0.8900668mm", y: "1.0644378mm"}, {x: "-0.750062mm", y: "0.924433mm"}, {x: "-0.6100572mm", y: "0.924941mm"}, {x: "-0.6100572mm", y: "1.829943mm"}, {x: "-0.8900668mm", y: "1.829943mm"}]} shape="polygon" />
<silkscreenpath route={[{"x":-1.5761969999999934,"y":1.0423906000000045},{"x":-1.5761969999999934,"y":1.5761969999999934},{"x":-1.0423906000000045,"y":1.5761969999999934}]} />
<silkscreenpath route={[{"x":1.5761969999999792,"y":1.0423906000000045},{"x":1.5761969999999792,"y":1.5761969999999934},{"x":1.0423906000000045,"y":1.5761969999999934}]} />
<silkscreenpath route={[{"x":1.5761969999999792,"y":-1.0423906000000045},{"x":1.5761969999999792,"y":-1.5761969999999934},{"x":1.0423906000000045,"y":-1.5761969999999934}]} />
<silkscreenpath route={[{"x":-1.5761969999999934,"y":-1.0423906000000045},{"x":-1.5761969999999934,"y":-1.5761969999999934},{"x":-1.0423906000000045,"y":-1.5761969999999934}]} />
<silkscreencircle pcbX="-2.080006mm" pcbY="1.320038mm" radius="0.119888mm" />
<silkscreentext text="{NAME}" pcbX="-0.1905mm" pcbY="2.8288mm" anchorAlignment="center" fontSize="1mm" />
<courtyardoutline outline={[{"x":-2.079943,"y":2.0799430000000143},{"x":2.079943,"y":2.0799430000000143},{"x":2.079943,"y":-2.079943},{"x":-2.079943,"y":-2.079943},{"x":-2.079943,"y":2.0799430000000143}]} />
      </footprint>}
      
      cadModel={{
        objUrl: "https://modelcdn.tscircuit.com/easyeda_models/assets/C635245.obj?uuid=103785d74e874e4db010fac49766a00a",
        stepUrl: "https://modelcdn.tscircuit.com/easyeda_models/assets/C635245.step?uuid=103785d74e874e4db010fac49766a00a",
        pcbRotationOffset: 0,
        modelOriginPosition: {"x":0,"y":0,"z":-1.029943},
      
      }}
      
      {...props}
    />
  )
}