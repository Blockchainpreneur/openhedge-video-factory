// 04_letters (39.6 s) — P and B: push up + sideways = P, crash down + sideways = B; the box; big orders; box to box; 3 touches.
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { Letters, PShape, BShape, MoneyBox, Orders, Touches } from "../figs/04";

const ID = "04_letters";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const W04: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const RC = (w: string, base: string, after: string) => wt(w, c(after)) - c(base);
  const letters = { two: RC("two", "now", "now"), letters: RC("letters", "now", "now"), p: c("p"), b: RC("b", "now", "and") };
  const pS = { shoots: RC("shoots", "push", "push"), hard: RC("hard", "push", "push"), side: RC("then", "push", "side"), stops: RC("stops", "push", "side"), sideways: RC("sideways", "push", "side"), drawp: RC("look", "push", "drawp"), shape: RC("shape", "push", "drawp"), thats: RC("thats", "push", "drawp"), p: RC("p", "push", "drawp") };
  const bS = { flip: RC("flip", "down", "down"), crashes: RC("crashes", "down", "down"), down: RC("down", "down", "down"), sideways: RC("sideways", "down", "down"), drawb: RC("thats", "down", "drawb"), b: RC("b", "down", "drawb") };
  const box = { sideways: RC("sideways", "box", "box"), boxw: RC("box", "box", "box"), patrick: RC("patrick", "box", "box"), money: RC("money", "box", "box") };
  const ord = {
    big: RC("big", "why", "why"), players: RC("players", "why", "why"), need: RC("need", "why", "why"), fill: RC("fill", "why", "why"), huge: RC("huge", "why", "why"), orders: RC("orders", "why", "why"),
    done: RC("done", "why", "leave"), price: RC("price", "why", "leave"), off: RC("off", "why", "leave"), next: RC("next", "why", "leave"), box2: RC("box", "why", "leave"),
    job: RC("job", "why", "job"), predict: RC("predict", "why", "job"), ride: RC("ride", "why", "job"), one: RC("one", "why", "job"), next2: RC("next", "why", "job"),
  };
  const tc = { waits: RC("waits", "touch", "touch"), box: RC("box", "touch", "touch"), touched: RC("touched", "touch", "touch"), three: RC("three", "touch", "touch"), t1: c("t1") - c("touch"), t2: c("t2") - c("touch"), t3: c("t3") - c("touch"), valid: c("valid") - c("touch") };
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <Letters t={t} b={letters} /> },
    { at: c("push"), native: true, el: (t) => <PShape t={t} b={pS} /> },
    { at: c("down"), native: true, el: (t) => <BShape t={t} b={bS} /> },
    { at: c("box"), native: true, el: (t) => <MoneyBox t={t} b={box} /> },
    { at: c("why"), native: true, el: (t) => <Orders t={t} b={ord} /> },
    { at: c("touch"), native: true, el: (t) => <Touches t={t} b={tc} /> },
  ]);
} };
