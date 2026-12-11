// Separate Remotion entry for the Instagram Reels factory, so a Reel bundle never includes (or breaks on)
// half-edited YouTube acts. Bundle: npx remotion bundle src/reels/index.ts
import { registerRoot } from "remotion";
import { ReelsRoot } from "./Root";
registerRoot(ReelsRoot);
