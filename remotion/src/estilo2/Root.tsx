import React from "react";
import { Composition } from "remotion";
import { Cima, Colas, Cono, Demo2, Duelo2, Explica, Fourier, Galton, Logos, Mente, Operador2, Personas, Revela, Sheet2 } from "./scenes2";
import { SHAPES, Caidas, Caos, Caza, Cierre, Demo3, Duelo3, Escala, Extremos, Fractal, Moneda, Reloj, Trans, Tu3, Vela } from "./scenes3";
import { Agua4, Ballena4, Ballena5, Ciclo4, Cima4, Demo4, Diez4, Duelo4, Duelo5, Escala4, Firma4, MODES, Paso4 } from "./scenes4";
import { Ballena, Demo, Duelo, Morph, Multitud, Operador, Producto, Sheet } from "./scenes";
const c = { fps: 30, width: 1920, height: 1080 };
export const Root: React.FC = () => <>
  <Composition id="demo" component={Demo} durationInFrames={606} {...c} />
  <Composition id="producto" component={Producto} durationInFrames={350} {...c} />
  <Composition id="morph" component={Morph} durationInFrames={275} defaultProps={{ mode: "fiel" as const }} {...c} />
  <Composition id="morph-hectic" component={Morph} durationInFrames={275} defaultProps={{ mode: "hectic" as const }} {...c} />
  <Composition id="morph-cine" component={Morph} durationInFrames={275} defaultProps={{ mode: "cine" as const }} {...c} />
  <Composition id="ballena" component={Ballena} durationInFrames={225} {...c} />
  <Composition id="multitud" component={Multitud} durationInFrames={225} {...c} />
  <Composition id="duelo" component={Duelo} durationInFrames={215} {...c} />
  <Composition id="operador" component={Operador} durationInFrames={215} {...c} />
  <Composition id="demo2" component={Demo2} durationInFrames={606} defaultProps={{ mix: "cine" as const }} {...c} />
  <Composition id="demo2-vivo" component={Demo2} durationInFrames={606} defaultProps={{ mix: "vivo" as const }} {...c} />
  <Composition id="revela" component={Revela} durationInFrames={224} {...c} />
  <Composition id="cima" component={Cima} durationInFrames={205} {...c} />
  <Composition id="explica" component={Explica} durationInFrames={190} {...c} />
  <Composition id="mente" component={Mente} durationInFrames={215} {...c} />
  <Composition id="fourier" component={Fourier} durationInFrames={215} {...c} />
  <Composition id="galton" component={Galton} durationInFrames={215} {...c} />
  <Composition id="cono" component={Cono} durationInFrames={190} {...c} />
  <Composition id="colas" component={Colas} durationInFrames={190} {...c} />
  <Composition id="personas" component={Personas} durationInFrames={210} {...c} />
  <Composition id="logos" component={Logos} durationInFrames={185} {...c} />
  <Composition id="duelo2" component={Duelo2} durationInFrames={185} {...c} />
  <Composition id="operador2" component={Operador2} durationInFrames={165} {...c} />
  <Composition id="demo4" component={Demo4} durationInFrames={606} {...c} />
  <Composition id="firma4" component={Firma4} durationInFrames={225} {...c} />
  <Composition id="ballena4" component={Ballena4} durationInFrames={225} {...c} />
  <Composition id="ballena5" component={Ballena5} durationInFrames={225} {...c} />
  <Composition id="duelo4" component={Duelo4} durationInFrames={211} {...c} />
  <Composition id="duelo5" component={Duelo5} durationInFrames={211} {...c} />
  <Composition id="escala4" component={Escala4} durationInFrames={225} {...c} />
  <Composition id="cima4" component={Cima4} durationInFrames={211} {...c} />
  <Composition id="diez4" component={Diez4} durationInFrames={225} {...c} />
  <Composition id="agua4" component={Agua4} durationInFrames={225} {...c} />
  <Composition id="ciclo4" component={Ciclo4} durationInFrames={225} {...c} />
  <Composition id="vela4" component={Vela} durationInFrames={211} defaultProps={{ v4: true }} {...c} />
  <Composition id="moneda4" component={Moneda} durationInFrames={211} defaultProps={{ v4: true }} {...c} />
  {MODES.map((m) => <Composition key={m} id={`p-${m}`} component={Paso4} durationInFrames={85} defaultProps={{ m }} {...c} />)}
  <Composition id="demo3" component={Demo3} durationInFrames={606} {...c} />
  <Composition id="caza" component={Caza} durationInFrames={225} {...c} />
  <Composition id="duelo3" component={Duelo3} durationInFrames={225} {...c} />
  <Composition id="caidas" component={Caidas} durationInFrames={225} {...c} />
  <Composition id="reloj" component={Reloj} durationInFrames={225} {...c} />
  <Composition id="vela" component={Vela} durationInFrames={211} {...c} />
  <Composition id="moneda" component={Moneda} durationInFrames={211} {...c} />
  <Composition id="caos" component={Caos} durationInFrames={225} {...c} />
  <Composition id="fractal" component={Fractal} durationInFrames={197} {...c} />
  <Composition id="extremos" component={Extremos} durationInFrames={211} {...c} />
  <Composition id="tu3" component={Tu3} durationInFrames={211} {...c} />
  <Composition id="escala" component={Escala} durationInFrames={225} {...c} />
  <Composition id="cierre" component={Cierre} durationInFrames={113} {...c} />
  {SHAPES.map((s) => <Composition key={s} id={`t-${s}`} component={Trans} durationInFrames={85} defaultProps={{ s }} {...c} />)}
  <Composition id="sheet2" component={Sheet2} durationInFrames={1} {...c} />
  <Composition id="sheet" component={Sheet} durationInFrames={1} {...c} />
</>;
