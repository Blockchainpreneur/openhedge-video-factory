// LEGENDS v1 — every exact number from the source video (54RDvZSmLGs numbers.md = transcript + description + frames). Read-only.
// External numbers (cold-open compilation) live in EXT and come from queue/items/54RDvZSmLGs/v1/context.md ([W url]).
// Equity-curve shapes between quoted points are ILLUSTRATIVE: never label them with invented values. Unknown values = dashed/neutral.
export const SRC = {
  managers: 25, filings: 983, lines: 218823, years: 10, quarters: 40, period: "Q3 2016 – Q2 2026", died: 2,
  aum13F: 100_000_000, fileDays: 45, ageWeeks: "6 weeks – 4.5 months", buffettAge: 96, icahnAge: 90,
  fee: { mgmt: 2, perf: 20, fund: 1_000_000_000, perYear: 20_000_000 },
  // the 25 (frame order)
  names: ["Ackman", "Akre", "Buffett", "Burry", "Coleman", "Dalio", "Druckenmiller", "Einhorn", "Gates", "Halvorsen", "Icahn", "Klarman", "Laffont", "Loeb", "Li Lu", "Mandel", "Munger", "Pabrai", "Peltz", "Simons", "Singer", "Smith", "Soros", "Tepper", "Wood"],
  // copy 1: all
  beat: 10, lagged: 15, medianVsSpx: -0.7, all25: 14.7, spx: 13.7, after2pct: 12.7, plusPts: 1.0,
  // copy 2: Buffett
  brkCopy: 11.2, brkStock: 12.7, appleTop: 35, appleOf: 40, luckBuffett: 49.5, randoms: 200,
  // bottom
  munger: 6.0, klarman: 5.0, soros: 4.8, rivianShare: 35, rivianFall: -78, rivianQ: "Q4 2021", icahn: -7.8, iepShare: 52, iepFrom: 56.08, iepTo: 6.5, iepWithDist: -6,
  // winners
  druck: 24, druckX: 8.4, druckSpxX: 3.6, druckLuck: 1, singer: 20.2, wood: 19.2, burry: 29, burryX: 10.6, burrySpxX: 3.1, burryLuck: "1 in 200",
  gme: { buy: 4.63, sell: 45.94, x: 9.9, buyAt: "Aug 2020", soldQ: "Q4 2020", filedSale: "Feb 2021", squeeze: "Jan 2021" },
  // copy 3: winners (first half Nov 2016–Aug 2021 → next five years, %/yr)
  top5: [
    { n: "Cathie Wood", f: "ARK", a: 46.5, b: -0.4 },
    { n: "Philippe Laffont", f: "Coatue", a: 35.9, b: 4.6 },
    { n: "Chase Coleman", f: "Tiger Global", a: 35.4, b: 4.3 },
    { n: "Michael Burry", f: "Scion", a: 30.6, b: 27.6 },
    { n: "Stephen Mandel", f: "Lone Pine", a: 30.3, b: 0.2 },
  ],
  top5Copy: 8.4, top5Spx: 11.4, woodPeakX: 7.2, woodPeak: "Feb 2021", woodDD: -77, woodRank: [1, 23], rankCorr: -0.07, burryRank: [4, 2], burryLast13F: "Nov 3, 2025",
  // copy 4: delay
  delayGain: 0.9,
  // copy 5: crowd
  crowd: 21.9, ndx: 20.7, crowdSince: 14.0, ndxSince: 14.8, since: "Aug 2021", crowdLagDays: 46, crowdN: 10,
  crowdNames: ["Alphabet", "Amazon", "Microsoft", "Meta", "Nvidia", "TSMC"],
  spacexRank: 9, spacexOwners: 7,
} as const;
