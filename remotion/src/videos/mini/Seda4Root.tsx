import React from "react";
import { Composition, registerRoot } from "remotion";
import { Seda4, Seda4D, SS } from "./Seda4";
registerRoot(() => <Composition id="Seda" component={Seda4} fps={30 * SS} width={1920} height={1080} durationInFrames={Seda4D * SS} />);
