# Recreating a source video

User, 2026-12-23: "si se mencionan papers o noticias muestra los papers o noticias reales; si se menciona a personas muestra las fotos; si hay cosas relevantes que debas extraer de cuadros del video a recrear hazlo, referenciándome a mí en los experimentos; si te mando un documental a recrear, se recrea con el formato original y estructura original."

## 1. Decide the type
| | **Experiment** (tests a strategy, an AI, data) | **Documentary** (tells a story about people, firms, events) |
|---|---|---|
| Who speaks | Luis did it: "I gave Claude…", "my test" | The narrator, as in the original. Never "I did" about somebody else's life |
| Structure | The source's beats, improved: the question goes first (`video-script`) | **The original's structure**: same chapters, same order, same role for each part |
| Format | MONO (`mono-style.md`) | **The original's format**: same kind of images (archive, photos, documents, maps, interviews), pace and length. MONO only for our own charts and figures |
| Data | Ours: we run the experiment | Facts checked against primary sources |
| Words | Always ours | Always ours: never copy sentences |

If a video mixes both, treat each part by its type. If the type isn't clear, ask with two options before writing.

## 2. Extract from the frames
Look at the frame sheets, not only at the transcript: much of the information is only on screen. Write `vN/extract.md`, one row per item: time, what it shows, the exact values, and what we do with it.
- Look for: charts and their axes, tables, code and parameters, prompts, dates, tickers, paper titles, headlines, faces and names, places, formulas. Take a full-size frame when the text is small.
- **Experiment:** each relevant item is recreated as mine. Run the same test with our data and show our result. Its numbers never appear as ours; if a test can't be run, it's left out.
- **Documentary:** each item is traced to its original (the paper, the filing, the photo) and that original is what we show.
- Never reuse the source's footage, screenshots, logo or voice.

## 3. Show the real thing
| When the script names | On screen |
|---|---|
| A paper | Its real first page: title, authors, and the key sentence marked in green |
| A news story | The real headline with the outlet's name and date |
| A person | A real photo, black and white, with name and why they matter in up to 6 words |
| A company, AI, exchange, coin or product | Its real logo, in every scene that names it (`mono-style.md`, "Logos") |
| An official document | The real page (regulator, central bank, court) |

- Open the page yourself and check that it says what the script says. Never build a fake page, retype a headline or invent a quote.
- Crop to the title and the key sentence; leave out ads, cookie banners and the outlet's stock photos.
- One page per screen, large: big word on the left (year, institution), page on the right. The green marker draws over the words while the voice says them.
- Never edit a real person's face or body, and never imply that they endorse us. Allowed: crop, black and white, contrast.
- Photos: free licence (Wikimedia Commons, press kits, public domain). Small credit on screen and in the description.
- If a site blocks automatic reading, use another source; don't disguise the browser.
- `vN/evidence.md`: item, URL, date seen, licence, credit text.
