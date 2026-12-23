# Spin-a-Team ⚽🎰

Spin a random club, pick a player from its squad, place him in your XI — repeat until you have a full starting eleven.

**Play:** open `index.html` (or the GitHub Pages URL). Add it to your iPhone home screen for an app-like experience.

## Modes
| Mode | Clubs | Players |
|---|---|---|
| Premier League 2026/27 | 20 | 478 |
| LaLiga 2026/27 | 20 | 435 |
| Serie A 2026/27 | 20 | 437 |
| Bundesliga 2026/27 | 18 | 389 |
| Ligue 1 2026/27 | 18 | 368 |
| Champions League 2026/27 (all 36 league-phase clubs) | 36 | 827 |
| Classic — 58 iconic teams | 58 | 980 |
| Eras drafts — 90s / 00s / 10s / 20s | 25 / 30 / 29 / 29 | big clubs only |
| World Cup | 61 | every winner 1930–2026 + iconic non-winners |
| World Cup Winners | 23 | every champion, 1930–2026 |

Classic teams: Arsenal 03/04 Invincibles · Chelsea 04/05 & 11/12 & 18/19 · Real Madrid 02/03 Galácticos & 16/17 three-peat ·
Barcelona 08/09 & 14/15 trebles · Man City 11/12, 18/19, 22/23 treble · Man Utd 98/99 treble & 07/08 · Liverpool 04/05 & 18/19 ·
Bayern 12/13 & 19/20 · Inter 09/10 · Milan 88/89 & 06/07 · Juventus 95/96 & 16/17 · PSG 19/20 & 24/25 · Ajax 94/95 ·
Dortmund 12/13 · Leverkusen 23/24 · Atlético 13/14 · Napoli 86/87 · Porto 03/04 · Monaco 16/17 · Leicester 15/16.

## How it plays
- Choose a mode and one of 36 formations (from 4-3-3 to 5-2-1-2, W-M and the 2-3-5 Pyramid) — or 🎲 Random.
- **Eras drafts** spin only teams from one decade (by the year the season started, so 1999/00 is the 90s), and only these clubs: Arsenal, Chelsea, Liverpool, Man City, Man United, Spurs · Real Madrid, Atlético, Barcelona · PSG, Lyon, Marseille, Monaco, Lille · Roma, Lazio, Milan, Inter, Napoli, Juventus · Bayern, Dortmund, Leverkusen · PSV, Feyenoord, Ajax. Extra Eras-only seasons are in `data/eras-more.js`; a player with several spells in one decade is rated separately for each.
- **World Cup** modes use national teams rated for that tournament (`data/world-cup.js`). Prices are estimated values just before each tournament.
- **History** tab keeps every finished draft, filterable by mode.
- **SPIN** → a club lands → pick any player (or 🎲 Random) → tap a slot. Green slots = natural position, amber = same line, red = out of position (rating penalty).
- Rules: no repeat clubs, 2 re-spins, optional auto-pick. Team OVR, chemistry and grade at full time; best score saved per mode.
- Tap any player for his card: outfield **PAC SHO PAS DRI DEF PHY**, goalkeepers **DIV HAN KIC REF SPD POS**.

## Budget mode
Pick a budget on the home screen (Off, €100m, €250m, €500m, €1bn or a custom amount). Each player shows his market value; you can't sign anyone you can't afford, and the game always keeps enough money back to fill your remaining slots. The result screen shows what you spent, and best scores are saved per mode and budget.

**Prices are estimates on Transfermarkt's scale** — Transfermarkt blocks automated access, so its figures couldn't be pulled directly. Notable players have hand-set values; everyone else is priced from their rating and league (`data/values.js`). Classic prices are values at the start of that season in that era's money; Transfermarkt has no values before about 2004, so earlier seasons are estimated from the transfer fees of the time.

## Data & ratings
- **Squads** (current modes) were collected in Dec 2026 from each club's Wikipedia page and cross-checked with FotMob, ESPN and summer-2026 transfer reports; players listed at two clubs were resolved from transfer news. Transfermarkt blocks automated access, so it couldn't be used directly.
- **Ratings** are hand-set overall ratings reflecting 2025/26 and 2026/27 form; attributes are built from a position profile plus style tags (fast, finisher, playmaker, physical…). Classic players have every attribute set by hand for that specific season.
- **Kits**: home-shirt colours and patterns (no badges/sponsors). 2026/27 designs follow published kit descriptions where available, otherwise the club's traditional home design.

## Updating
Each mode lives in `data/*.js`. A player is one entry: `POS Name OVR [tags]`, e.g. `ST Erling Haaland 91 kh`, or with explicit attributes `ST Thierry Henry 94 96,93,86,92,40,79`.
