import React, { useMemo } from "react";
import { Bg, BgMode } from "../style/Bg";
import { useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { NegBackground } from "../style/Backgrounds";
import { C, display, tabular, EASE_INOUT, EASE } from "../style/tokens";
import { Header, Pill, Progress } from "../style/ui";
import { exit, clamp, sampleCurve, smooth, fmt, enter } from "./common";

const RAW = smooth(sampleCurve(260, 7578483, 0.43), 3);
const RET = RAW.map((v) => (v / RAW[0] - 1) * 100);
const MN = Math.min(...RET, 0), MX = Math.max(...RET);
const DD = Math.max(...RAW.map((v, i) => 1 - v / Math.max(...RAW.slice(0, i + 1))))* 100;
const FLOOR = -0.2;
const P3 = RET.map((v, i) => new THREE.Vector3((i / (RET.length - 1)) * 12 - 6, FLOOR + 0.15 + ((v - MN) / (MX - MN)) * 3.2, 0));
const CURVE = new THREE.CatmullRomCurve3(P3);
const SEG = 1200, RAD = 10;

const curtainMat = () => new THREE.ShaderMaterial({
  transparent: true, depthWrite: false, side: THREE.DoubleSide,
  uniforms: { reveal: { value: -6 }, color: { value: new THREE.Color(C.peach) } },
  vertexShader: `varying float vy; varying float vx; attribute float t; void main(){ vy=t; vx=position.x; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);} `,
  fragmentShader: `uniform float reveal; uniform vec3 color; varying float vy; varying float vx; void main(){ if(vx>reveal) discard; gl_FragColor=vec4(color, pow(vy,1.6)*0.38);} `,
});
const dotsMat = () => new THREE.ShaderMaterial({
  transparent: true, depthWrite: false,
  vertexShader: `varying float d; void main(){ d=length(position.xz)/9.0; vec4 mv=modelViewMatrix*vec4(position,1.0); gl_PointSize=3.0*(10.0/-mv.z); gl_Position=projectionMatrix*mv;} `,
  fragmentShader: `varying float d; void main(){ vec2 c=gl_PointCoord-0.5; if(length(c)>0.5) discard; gl_FragColor=vec4(1.0,1.0,1.0,(1.0-smoothstep(0.3,1.0,d))*0.35);} `,
});

const Scene: React.FC<{ p: number; pull: number }> = ({ p, pull }) => {
  const { camera } = useThree();
  const tube = useMemo(() => new THREE.TubeGeometry(CURVE, SEG, 0.022, RAD, false), []);
  const curtain = useMemo(() => {
    const pos: number[] = [], t: number[] = [], idx: number[] = [];
    const N = 600;
    for (let i = 0; i <= N; i++) { const q = CURVE.getPoint(i / N); pos.push(q.x, q.y, q.z, q.x, FLOOR, q.z); t.push(1, 0); if (i < N) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("t", new THREE.Float32BufferAttribute(t, 1)); g.setIndex(idx); return g;
  }, []);
  const cMat = useMemo(curtainMat, []);
  const dots = useMemo(() => { const a: number[] = []; for (let x = -9; x <= 9; x += 0.3) for (let z = -6; z <= 4; z += 0.3) a.push(x, FLOOR, z); const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(a, 3)); return g; }, []);
  const dMat = useMemo(dotsMat, []);
  const head = CURVE.getPoint(Math.max(0.0001, p));
  cMat.uniforms.reveal.value = head.x;
  tube.setDrawRange(0, Math.floor(SEG * RAD * 6 * p));
  // camera: follow the head low and close, then pull back to reveal the whole curve
  const follow = new THREE.Vector3(head.x - 2.6, head.y + 1.1, 6.2);
  const wide = new THREE.Vector3(0.4, 3.2, 13.5);
  camera.position.copy(follow.lerp(wide, pull));
  const look = new THREE.Vector3(head.x + 0.8, head.y, 0).lerp(new THREE.Vector3(0.4, 1.1, 0), pull);
  camera.lookAt(look);
  return (
    <>
      <points geometry={dots} material={dMat} />
      <mesh geometry={curtain} material={cMat} />
      <mesh geometry={tube}><meshBasicMaterial color="#FFFFFF" /></mesh>
      <mesh position={head}><sphereGeometry args={[0.06, 32, 32]} /><meshBasicMaterial color="#FFFFFF" /></mesh>
      <mesh position={head}><sphereGeometry args={[0.16, 32, 32]} /><meshBasicMaterial color={C.peach} transparent opacity={0.22} depthWrite={false} /></mesh>
    </>
  );
};

export const EquityCurve3D: React.FC<{ bg?: BgMode }> = ({ bg = "neg" }) => {
  const f = useCurrentFrame();
  const { durationInFrames, width, height, fps } = useVideoConfig();
  const p = interpolate(f, [6, 100], [0.002, 1], { ...clamp, easing: EASE_INOUT });
  const pull = interpolate(f, [70, 140], [0, 1], { ...clamp, easing: EASE });
  const cur = RET[Math.round(p * (RET.length - 1))];
  const done = enter(f, fps, 105);
  return (
    <Bg mode={bg}>
      <div style={{ position: "absolute", inset: 0, opacity: exit(f, durationInFrames) }}>
        <ThreeCanvas width={width} height={height} camera={{ fov: 34, position: [0, 2, 12] }} gl={{ antialias: true }}>
          <Scene p={p} pull={pull} />
        </ThreeCanvas>
        <Header title="Nine years in one line" sub="Bitcoin hourly · cumulative net return · after costs" />
        <div style={{ position: "absolute", left: 120, top: 250 }}>
          <div style={{ fontFamily: display, fontWeight: 300, fontSize: 120, letterSpacing: "-0.045em", color: C.text, ...tabular }}>{cur >= 0 ? "+" : "−"}{fmt(Math.abs(cur), 0)}%</div>
          <div style={{ marginTop: 10, opacity: done, transform: `translateY(${(1 - done) * 10}px)` }}><Pill>Max drawdown −{fmt(DD, 1)}%</Pill></div>
        </div>
      </div>
      <Progress from={0.38} to={0.4} />
    </Bg>
  );
};
