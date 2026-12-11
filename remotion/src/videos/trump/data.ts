// TRUMP v1 — every exact number from the source video (rp3Jz_8EdXw: queue/items/rp3Jz_8EdXw/numbers.md = transcript + description + frames). Read-only.
// External montage facts (02_context only) are in EXT, verified 2026-12-02 (queue/items/rp3Jz_8EdXw/v1/context.md, [W url]).
// NO INVENTED DATA: intraday price paths, histogram bar heights, per-event TACO returns, per-trade P&L are UNKNOWN → draw them neutral (dashed / empty slots) or omit.
export const MINUS = "−";
export const SRC = {
  // the opening story — April 9, 2025
  apr9: { post: "9:37 am", text: "THIS IS A GREAT TIME TO BUY!!!", sign: "DJT", pause: "1:18 pm", pauseSec: "1:18:40 pm", gap: "3 h 41 min", pauseDays: 90,
    pnl: 41575 /* 1 Nasdaq future, 9:38 am → 4:00 pm close */, next: 3 /* % next 1-min candle after the pause */, vol: 3 /* × volume in the 1:18 candle */,
    china: 125 /* % tariff the post opens with */, words: 100 /* the pause comes ~100 words later */ },
  // dataset
  data: { posts: 12045, perDay: 19, from: "Jan 20, 2025", to: "Oct 5, 2026", recordDay: "Mar 10, 2025", record: 138, night: 789 /* midnight–6 am */,
    markets: ["Nasdaq", "S&P 500", "Dow", "Russell", "10-yr Treasury", "30-yr Treasury", "Oil", "Gold", "Euro", "Yen"], window: 5 /* min */, baseDays: 20,
    scale: [1.0, 3.0, 10.0], random: 40000, luckDraws: 10000 },
  // Q1 — does the market listen?
  listen: { post: 1.01, random: 0.99, bigPost: 9.1, bigRandom: 12.7 /* % of moves > 3× normal; spoken 9 / 13 */, chips: 1.0 /* nicknames, ratings, polls */ },
  // Q2 — which words? (Nasdaq 5-min median vs normal, bar-chart cut)
  words: { topics: [ { k: "Tariffs", v: 1.24 }, { k: "China", v: 1.35 }, { k: "Fed", v: 1.33 }, { k: "Stock market", v: 1.18 }, { k: "Everything else", v: 1.0 } ],
    extreme: [ { k: "Random", v: 0.8 }, { k: "Tariffs", v: 5.6 }, { k: "China", v: 7.1 }, { k: "Fed", v: 2.6 } ] /* % of moves > 10× normal */, times: "7–9×",
    luckTariff: 0.14 /* % */, stock: { v: 1.18, luck: 12.6 /* spoken "12%" */ } },
  // Q3 — which markets? (frame heatmap, small text approximate; NEVER show next to the Q2 bar values in the same beat)
  heat: { cols: ["Tariffs", "China", "Fed", "War/oil"], rows: [
    { m: "Nasdaq", v: [1.26, 1.36, 1.35, 0.98] }, { m: "S&P 500", v: [1.32, 1.31, 1.39, 1.03] }, { m: "Russell", v: [1.15, 1.18, 1.22, 1.06] },
    { m: "Gold", v: [1.21, 1.11, 1.14, 1.01] }, { m: "Euro", v: [1.01, 1.17, 1.15, 1.0] }, { m: "Oil", v: [1.09, 1.04, 0.97, 1.18] },
    { m: "Treasuries", v: [1.0, 1.0, 1.0, 1.0] }, { m: "Yen", v: [1.01, 1.02, 1.0, 1.0] } ],
    spoken: { gold: 21, euro: [15, 17], oil: 18, bondsYen: 1.0 } },
  // Q4 — the biggest posts
  podium: [
    { rank: 3, date: "Jun 11, 2026", what: "talks with Iran", move: "+1.4% in 5 min" },
    { rank: 2, date: "Apr 9, 2025", what: "90-day pause", move: "+3.5% in 5 min", hour: "+6.9% in 1 hour" },
    { rank: 1, date: "Oct 10, 2025", time: "4:50 pm · Friday", what: "100% tariff on China", move: "−1% in 9 min" /* "almost 1%" */, pnl: -4675,
      sunday: "Sun 12:43 pm", sundayText: "Don't worry about China. It will all be fine.", open: 2.1 /* frame +2.1%, spoken "2%" */ } ],
  words2: { adjectives: ["tremendous", "beautiful", "like never before"], adjX: 0.0, number: "125%" },
  // Q4b — before the post (30 min before tariff posts, Nasdaq)
  before: { tariff: 1.17, random: 0.99, minutes: 30 },
  // Q5 — trade the headline (1 Nasdaq contract, $45 per round trip; follow the first minute, hold 15 min)
  trade: { cost: 45, hold: 15, topics: -49305, perTrade: -102, worse: "2×", allTrades: 7926, all: -571030, fade: 15840 /* bet against, posts with a big first minute */, fadeLuck: 10 },
  // Q6 — TACO (tariff/China post + drop > 2× normal hour → buy Nasdaq at that day's close)
  taco: { events: 48, d1: { taco: 0.16, rnd: 0.09, luck: 35 }, d5: { taco: 1.14, rnd: 0.45, luck: 4, pos: 77 }, d20: { taco: 2.70, rnd: 1.73, luck: 11 },
    fading: [ { k: "2025 H1", v: 35 }, { k: "2025 H2", v: 18 }, { k: "2026 H1", v: 23 }, { k: "2026 H2", v: 13 } ] /* % more than normal, tariff+China posts on Nasdaq */ },
} as const;
// 02_context montage — external, verified 2026-12-02. Never more than what is written here.
export const EXT = {
  volfefe: { who: "JPMorgan", year: 2019, date: "Sep 9, 2019", name: "Volfefe Index", what: "Treasury yields · 5 min after a tweet" },
  plos: { who: "Brans · Scholtens", year: 2020, venue: "PLOS ONE", title: "Under his thumb", finding: "negative company tweets → lower value" },
  apr9: { outlet: "AP", date: "Apr 9, 2025", nasdaq: 12.2, sp: 9.5, rank: "S&P: 3rd-best day since 1940" },
  taco: { who: "Robert Armstrong", outlet: "Financial Times · Unhedged", date: "May 2, 2025", acronym: "TACO", long: "Trump Always Chickens Out" },
  oct10: { outlet: "AP", date: "Oct 10, 2025", nasdaq: -3.6, rank: "worst day since April" },
} as const;
export const QUESTIONS = ["Does it listen?", "Which words?", "Which markets?", "Which posts?", "Can you trade it?", "The TACO trade"] as const;
export const PROMISES = ["The word", "Never flinch", "Trade every post", "Plug and play"] as const;
