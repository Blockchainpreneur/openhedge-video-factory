import React from "react";
import { Composition, registerRoot } from "remotion";
import { MiniA } from "./A";
import { MiniB } from "./B";
import { D } from "./kit";
registerRoot(() => <><Composition id="MiniA" component={MiniA} fps={30} width={1920} height={1080} durationInFrames={D} /><Composition id="MiniB" component={MiniB} fps={30} width={1920} height={1080} durationInFrames={D} /></>);
