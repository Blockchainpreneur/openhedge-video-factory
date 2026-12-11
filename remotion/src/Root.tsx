import React from "react";
import { Composition } from "remotion";
import { CATALOG } from "./catalog";
import { ROUND2 } from "./round2";
import { ROUND3 } from "./round3";
import { ROUND4 } from "./round4";
import { ROUND5 } from "./round5";
import { ROUND6 } from "./round6";
import { ROUND7 } from "./round7";
import { GPTFull, framesFor } from "./videos/gpt2/FullVideo";
import { CarryFull, framesFor as carryFrames } from "./videos/carry/FullVideo";
import { OrbFull, framesFor as orbFrames } from "./videos/orb/FullVideo";
import { Orb2Full, framesFor as orb2Frames } from "./videos/orb2/FullVideo";
import { Thumb } from "./videos/thumbs/Thumbs";
import { Carry2Full, framesFor as carry2Frames } from "./videos/carry2/FullVideo";
import { Carry3Full, framesFor as carry3Frames } from "./videos/carry3/FullVideo";
import { Claude1Full, framesFor as claude1Frames } from "./videos/claude1/FullVideo";
import { Exits1Full, framesFor as exits1Frames } from "./videos/exits1/FullVideo";
import { TaFull, framesFor as taFrames } from "./videos/ta/FullVideo";
import { WhFull, framesFor as whFrames } from "./videos/wh/FullVideo";
import { QmFull, framesFor as qmFrames } from "./videos/qm/FullVideo";
import { BnFull, framesFor as bnFrames } from "./videos/bn/FullVideo";
import { BotsFull, framesFor as botsFrames } from "./videos/bots/FullVideo";
import { Bots2Full, framesFor as bots2Frames } from "./videos/bots2/FullVideo";
import { Bots3Full, framesFor as bots3Frames } from "./videos/bots3/FullVideo";
import { Tn2Full, framesFor as tn2Frames } from "./videos/tn2/FullVideo";
import { Tn2bFull, framesFor as tn2bFrames } from "./videos/tn2b/FullVideo";
import { Tn3Full, framesFor as tn3Frames } from "./videos/tn3/FullVideo";
import { Tn1Full, framesFor as tn1Frames } from "./videos/tn1/FullVideo";
import { Tn1bFull, framesFor as tn1bFrames } from "./videos/tn1b/FullVideo";
import { EvcoinFull, framesFor as evcoinFrames } from "./videos/evcoin/FullVideo";
import { HftFull, framesFor as hftFrames } from "./videos/hft/FullVideo";
import { LegendsFull, framesFor as legendsFrames } from "./videos/legends/FullVideo";
import { OptFull, framesFor as optFrames } from "./videos/opt/FullVideo";
import { PropFull, framesFor as propFrames } from "./videos/prop/FullVideo";
import { Gpt7Full, framesFor as gpt7Frames } from "./videos/gpt7/FullVideo";
import { PolyFull, framesFor as polyFrames } from "./videos/poly/FullVideo";
import { KnewFull, framesFor as knewFrames } from "./videos/knew/FullVideo";
import { CongressFull, framesFor as congressFrames } from "./videos/congress/FullVideo";
import { Win90Full, framesFor as win90Frames } from "./videos/win90/FullVideo";
import { DaytradeFull, framesFor as daytradeFrames } from "./videos/daytrade/FullVideo";
import { TrumpFull, framesFor as trumpFrames } from "./videos/trump/FullVideo";
import { NewsFull, framesFor as newsFrames } from "./videos/news830/FullVideo";
import { AisystemFull, framesFor as aisystemFrames } from "./videos/aisystem/FullVideo";
import { HfpaperFull, framesFor as hfpaperFrames } from "./videos/hfpaper/FullVideo";
const base = { fps: 30, width: 1920, height: 1080, durationInFrames: 150 } as const;
export const Root: React.FC = () => (<>
  {CATALOG.map((c) => <Composition key={c.id} id={c.id} component={c.comp} {...base} defaultProps={c.props} />)}
  {ROUND2.map((c) => <Composition key={c.id} id={c.id} component={c.comp} {...base} durationInFrames={180} />)}
  {ROUND3.map((c) => <Composition key={c.id} id={c.id} component={c.comp} {...base} durationInFrames={180} />)}
  {ROUND4.map((c) => <Composition key={c.id} id={c.id} component={c.comp} {...base} durationInFrames={180} />)}
  {ROUND5.map((c) => <Composition key={c.id} id={c.id} component={c.comp} {...base} durationInFrames={180} />)}
  {ROUND6.map((c) => <Composition key={c.id} id={c.id} component={c.comp} {...base} durationInFrames={180} />)}
  {ROUND7.map((c) => <Composition key={c.id} id={c.id} component={c.comp} {...base} durationInFrames={240} />)}
  <Composition id="GPTFull" component={GPTFull} {...base} durationInFrames={framesFor()} />
  <Composition id="GPTAct" component={GPTFull} {...base} defaultProps={{ only: "01_hook" } as { only?: string }} calculateMetadata={({ props }) => ({ durationInFrames: framesFor((props as { only?: string }).only) })} />
  <Composition id="CarryFull" component={CarryFull} {...base} durationInFrames={carryFrames()} />
  <Composition id="CarryAct" component={CarryFull} {...base} defaultProps={{ only: "01_promise" } as { only?: string }} calculateMetadata={({ props }) => ({ durationInFrames: carryFrames((props as { only?: string }).only) })} />
  <Composition id="Carry2Full" component={Carry2Full} {...base} durationInFrames={carry2Frames()} />
  <Composition id="Carry2Act" component={Carry2Full} {...base} defaultProps={{ only: "01_cold" } as { only?: string }} calculateMetadata={({ props }) => ({ durationInFrames: carry2Frames((props as { only?: string }).only) })} />
  <Composition id="Carry3Full" component={Carry3Full} {...base} durationInFrames={carry3Frames()} />
  <Composition id="Carry3Act" component={Carry3Full} {...base} defaultProps={{ only: "01_cold" } as { only?: string }} calculateMetadata={({ props }) => ({ durationInFrames: carry3Frames((props as { only?: string }).only) })} />
  <Composition id="Claude1Full" component={Claude1Full} {...base} durationInFrames={claude1Frames()} />
  <Composition id="Claude1Act" component={Claude1Full} {...base} defaultProps={{ only: "01_cold" } as { only?: string }} calculateMetadata={({ props }) => ({ durationInFrames: claude1Frames((props as { only?: string }).only) })} />
  <Composition id="Exits1Full" component={Exits1Full} {...base} durationInFrames={exits1Frames()} />
  <Composition id="Exits1Act" component={Exits1Full} {...base} defaultProps={{ only: "01_cold" } as { only?: string }} calculateMetadata={({ props }) => ({ durationInFrames: exits1Frames((props as { only?: string }).only) })} />
  <Composition id="TaFull" component={TaFull} {...base} durationInFrames={taFrames()} />
  <Composition id="TaAct" component={TaFull} {...base} defaultProps={{ only: "01_cold" } as { only?: string }} calculateMetadata={({ props }) => ({ durationInFrames: taFrames((props as { only?: string }).only) })} />
  <Composition id="WhFull" component={WhFull} {...base} durationInFrames={whFrames()} />
  <Composition id="WhAct" component={WhFull} {...base} defaultProps={{ only: "01_cold" } as { only?: string }} calculateMetadata={({ props }) => ({ durationInFrames: whFrames((props as { only?: string }).only) })} />
  <Composition id="QmFull" component={QmFull} {...base} durationInFrames={qmFrames()} />
  <Composition id="QmAct" component={QmFull} {...base} defaultProps={{ only: "01_cold" } as { only?: string }} calculateMetadata={({ props }) => ({ durationInFrames: qmFrames((props as { only?: string }).only) })} />
  <Composition id="BnFull" component={BnFull} {...base} durationInFrames={bnFrames()} />
  <Composition id="BnAct" component={BnFull} {...base} defaultProps={{ only: "01_cold" } as { only?: string }} calculateMetadata={({ props }) => ({ durationInFrames: bnFrames((props as { only?: string }).only) })} />
  <Composition id="BotsFull" component={BotsFull} {...base} durationInFrames={botsFrames()} />
  <Composition id="BotsAct" component={BotsFull} {...base} defaultProps={{ only: "01_cold" } as { only?: string }} calculateMetadata={({ props }) => ({ durationInFrames: botsFrames((props as { only?: string }).only) })} />
  <Composition id="Bots2Full" component={Bots2Full} {...base} durationInFrames={bots2Frames()} />
  <Composition id="Bots2Act" component={Bots2Full} {...base} defaultProps={{ only: "01_cold" } as { only?: string }} calculateMetadata={({ props }) => ({ durationInFrames: bots2Frames((props as { only?: string }).only) })} />
  <Composition id="Bots3Full" component={Bots3Full} {...base} durationInFrames={bots3Frames()} />
  <Composition id="Bots3Act" component={Bots3Full} {...base} defaultProps={{ only: "01_cold" } as { only?: string }} calculateMetadata={({ props }) => ({ durationInFrames: bots3Frames((props as { only?: string }).only) })} />
  <Composition id="Tn1Full" component={Tn1Full} {...base} durationInFrames={tn1Frames()} />
  <Composition id="Tn1Act" component={Tn1Full} {...base} defaultProps={{ only: "01_cold" } as { only?: string }} calculateMetadata={({ props }) => ({ durationInFrames: tn1Frames((props as { only?: string }).only) })} />
  <Composition id="Tn1bFull" component={Tn1bFull} {...base} durationInFrames={tn1bFrames()} />
  <Composition id="Tn1bAct" component={Tn1bFull} {...base} defaultProps={{ only: "01_cold" } as { only?: string }} calculateMetadata={({ props }) => ({ durationInFrames: tn1bFrames((props as { only?: string }).only) })} />
  <Composition id="EvcoinFull" component={EvcoinFull} {...base} durationInFrames={evcoinFrames()} />
  <Composition id="EvcoinAct" component={EvcoinFull} {...base} defaultProps={{ only: "01_cold" } as { only?: string }} calculateMetadata={({ props }) => ({ durationInFrames: evcoinFrames((props as { only?: string }).only) })} />
  <Composition id="Tn2Full" component={Tn2Full} {...base} durationInFrames={tn2Frames()} />
  <Composition id="Tn2Act" component={Tn2Full} {...base} defaultProps={{ only: "01_cold" } as { only?: string }} calculateMetadata={({ props }) => ({ durationInFrames: tn2Frames((props as { only?: string }).only) })} />
  <Composition id="Tn2bFull" component={Tn2bFull} {...base} durationInFrames={tn2bFrames()} />
  <Composition id="Tn2bAct" component={Tn2bFull} {...base} defaultProps={{ only: "01_cold" } as { only?: string }} calculateMetadata={({ props }) => ({ durationInFrames: tn2bFrames((props as { only?: string }).only) })} />
  <Composition id="Tn3Full" component={Tn3Full} {...base} durationInFrames={tn3Frames()} />
  <Composition id="Tn3Act" component={Tn3Full} {...base} defaultProps={{ only: "01_cold" } as { only?: string }} calculateMetadata={({ props }) => ({ durationInFrames: tn3Frames((props as { only?: string }).only) })} />
  <Composition id="HftFull" component={HftFull} {...base} durationInFrames={hftFrames()} />
  <Composition id="HftAct" component={HftFull} {...base} defaultProps={{ only: "01_cold" } as { only?: string }} calculateMetadata={({ props }) => ({ durationInFrames: hftFrames((props as { only?: string }).only) })} />
  <Composition id="LegendsFull" component={LegendsFull} {...base} durationInFrames={legendsFrames()} />
  <Composition id="LegendsAct" component={LegendsFull} {...base} defaultProps={{ only: "01_cold" } as { only?: string }} calculateMetadata={({ props }) => ({ durationInFrames: legendsFrames((props as { only?: string }).only) })} />
  <Composition id="OptFull" component={OptFull} {...base} durationInFrames={optFrames()} />
  <Composition id="OptAct" component={OptFull} {...base} defaultProps={{ only: "01_cold" } as { only?: string }} calculateMetadata={({ props }) => ({ durationInFrames: optFrames((props as { only?: string }).only) })} />
  <Composition id="PropFull" component={PropFull} {...base} durationInFrames={propFrames()} />
  <Composition id="PropAct" component={PropFull} {...base} defaultProps={{ only: "01_cold" } as { only?: string }} calculateMetadata={({ props }) => ({ durationInFrames: propFrames((props as { only?: string }).only) })} />
  <Composition id="OrbFull" component={OrbFull} {...base} durationInFrames={orbFrames()} />
  <Composition id="OrbAct" component={OrbFull} {...base} defaultProps={{ only: "01_cold" } as { only?: string }} calculateMetadata={({ props }) => ({ durationInFrames: orbFrames((props as { only?: string }).only) })} />
  <Composition id="Orb2Full" component={Orb2Full} {...base} durationInFrames={orb2Frames()} />
  <Composition id="Orb2Act" component={Orb2Full} {...base} defaultProps={{ only: "01_cold" } as { only?: string }} calculateMetadata={({ props }) => ({ durationInFrames: orb2Frames((props as { only?: string }).only) })} />
  <Composition id="Gpt7Full" component={Gpt7Full} {...base} durationInFrames={gpt7Frames()} />
  <Composition id="Gpt7Act" component={Gpt7Full} {...base} defaultProps={{ only: "01_cold" } as { only?: string }} calculateMetadata={({ props }) => ({ durationInFrames: gpt7Frames((props as { only?: string }).only) })} />
  <Composition id="PolyFull" component={PolyFull} {...base} durationInFrames={polyFrames()} />
  <Composition id="PolyAct" component={PolyFull} {...base} defaultProps={{ only: "01_cold" } as { only?: string }} calculateMetadata={({ props }) => ({ durationInFrames: polyFrames((props as { only?: string }).only) })} />
  <Composition id="KnewFull" component={KnewFull} {...base} durationInFrames={knewFrames()} />
  <Composition id="KnewAct" component={KnewFull} {...base} defaultProps={{ only: "01_cold" } as { only?: string }} calculateMetadata={({ props }) => ({ durationInFrames: knewFrames((props as { only?: string }).only) })} />
  <Composition id="CongressFull" component={CongressFull} {...base} durationInFrames={congressFrames()} />
  <Composition id="CongressAct" component={CongressFull} {...base} defaultProps={{ only: "01_cold" } as { only?: string }} calculateMetadata={({ props }) => ({ durationInFrames: congressFrames((props as { only?: string }).only) })} />
  <Composition id="Win90Full" component={Win90Full} {...base} durationInFrames={win90Frames()} />
  <Composition id="Win90Act" component={Win90Full} {...base} defaultProps={{ only: "01_cold" } as { only?: string }} calculateMetadata={({ props }) => ({ durationInFrames: win90Frames((props as { only?: string }).only) })} />
  <Composition id="DaytradeFull" component={DaytradeFull} {...base} durationInFrames={daytradeFrames()} />
  <Composition id="DaytradeAct" component={DaytradeFull} {...base} defaultProps={{ only: "01_cold" } as { only?: string }} calculateMetadata={({ props }) => ({ durationInFrames: daytradeFrames((props as { only?: string }).only) })} />
  <Composition id="TrumpFull" component={TrumpFull} {...base} durationInFrames={trumpFrames()} />
  <Composition id="TrumpAct" component={TrumpFull} {...base} defaultProps={{ only: "01_cold" } as { only?: string }} calculateMetadata={({ props }) => ({ durationInFrames: trumpFrames((props as { only?: string }).only) })} />
  <Composition id="NewsFull" component={NewsFull} {...base} durationInFrames={newsFrames()} />
  <Composition id="NewsAct" component={NewsFull} {...base} defaultProps={{ only: "01_cold" } as { only?: string }} calculateMetadata={({ props }) => ({ durationInFrames: newsFrames((props as { only?: string }).only) })} />
  <Composition id="AisystemFull" component={AisystemFull} {...base} durationInFrames={aisystemFrames()} />
  <Composition id="AisystemAct" component={AisystemFull} {...base} defaultProps={{ only: "01_cold" } as { only?: string }} calculateMetadata={({ props }) => ({ durationInFrames: aisystemFrames((props as { only?: string }).only) })} />
  <Composition id="HfpaperFull" component={HfpaperFull} {...base} durationInFrames={hfpaperFrames()} />
  <Composition id="HfpaperAct" component={HfpaperFull} {...base} defaultProps={{ only: "01_cold" } as { only?: string }} calculateMetadata={({ props }) => ({ durationInFrames: hfpaperFrames((props as { only?: string }).only) })} />
  <Composition id="Thumb"component={Thumb} {...base} durationInFrames={1} defaultProps={{ v: "carry_v2" } as { v: string }} />
</>);
