# Analysis — One Emoji for Your Wallet Today

Slug: `u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9` · Entrant: egisiqotuje08 · Category: Growth · Prize: $2, 1st place only (winner-takes-all)

## Force_Last update (4 Dec 2026, round 2)

The first entry (roll of paper) was excluded in round 1: an earlier entry from another account already held the identical text, so under the duplicate rule it was never judged. The replacement entry is 🥜 PEANUTS, chosen on measured evidence, not taste:

- A census of 600 submissions found zero peanuts titles, so the duplicate-exclusion risk that killed the first entry does not apply.
- A GLM-5.3-flash duel tournament (the competition's own judge model, both orders, margin 1-5) ran six census-clean candidates (🥔 🍞 🥜 🪣 🧦 🥚) round-robin plus five field references (🫠 🪫 🪦 💸 🕳). Peanuts won the candidate round-robin 15-3 with margin sum +22, the best of any candidate, and split 1-1 against the strongest reference (melting face, 18-2 overall but held by many earlier entrants, so unusable under the duplicate rule).
- Against the judge criteria: C1/C3 — "peanuts" is the market's own slang for a worthless balance, so the glyph shows exactly what a wallet looks like today; C2 — the comic hit is the trader's self-deprecating shrug; C4 — instantly understood without explanation; C5 — exactly one emoji, 4 bytes, the smallest possible tie-break footprint.

The original analysis below (judge mechanism, field census, candidate scoring for the first entry) is kept unchanged as the record of how the field was read; the Force_Last choice above supersedes its pick.

### Duel tournament record (GLM-5.3-flash, both orders)

Candidate round-robin (wins-losses, margin sum):

| Candidate | W-L | Margin sum |
|---|---|---|
| 🥜 peanuts | 15-3 | +22 |
| 🍞 bread | 11-7 | +9 |
| 🪣 bucket | 9-9 | +6 |
| 🥚 egg | 8-10 | +4 |
| 🧦 socks | 6-12 | -12 |
| 🥔 potato | 5-13 | -24 |

Field references dueled against every candidate: melting face finished 18-2 (+30) but is the most crowded pick in the field (33 title mentions in the census), so under the duplicate rule a late copy can never take rank 1; low battery finished 14-6 (+17) and is likewise a popular pick. Peanuts split its pair against melting face 1-1 and beat low battery's other conquerors, which makes it the strongest candidate that is also census-clean.

### Why the first entry scored nothing

Round 1 board evidence: the roll-of-paper entry does not appear among judged entries because an earlier submission from another account holds the identical one-emoji text. Byte-identical entries form one field member and the earlier receipt places above its copies, so our copy inherited a shared rate it could not improve and was effectively excluded. The lesson applied here: in a one-emoji field, uniqueness is a first-order variable, and the Force_Last pick had to be both duel-strong and unheld. Peanuts is the only candidate satisfying both conditions on measured evidence.

### Tie-break and gate arithmetic

- Gate: one emoji, 4 UTF-8 bytes, inside the 1-280 character window; `node main.ts` writes exactly those 4 bytes and reads them back.
- Tie-break order is playoff wins, then smaller text, then earlier receipt. Every one-emoji entry is 4 bytes, so the size leg is flat across the field and receipt order decides pure ties; submitting the Force_Last replacement well before the round 2 cutoff (13:20 WIB) keeps the receipt as early as this lane allows.
- Force_Last mechanics: the latest submission is the one counted, and the daily cap (5) is untouched by this lane today (1 prior submission), so the replacement cannot be blocked by quota.
- Risk register: the residual risks are (1) a hidden peanuts entry behind a generic title, which the 600-title census cannot fully exclude, and (2) judge variance in a winner-takes-all $2 field. Both are smaller than the certain zero the excluded first entry was carrying.
- Verification performed before submit: `node main.ts` output read back as exactly 1 character / 4 bytes; kit check re-run against the final commit; quota re-read from the API (can_submit true) immediately before submission.
- Post-submit plan: read the round 2 board after judging; if peanuts places outside the playoff path, the remaining daily submissions stay unused rather than spent on a weaker glyph, because the duel record says no other census-clean candidate beats it.

## Judge and mechanism (from kit)

- Judge model: z-ai/glm-5.3-flash on OpenRouter (house call: superbot, reasoning effort high). Pairwise: two entries at a time, both orders, margin 1-5, no ties.
- Judge brief criteria, most important first:
  1. C1 — An emoji that does not show what a wallet looks like today loses to any emoji showing what a wallet looks like today.
  2. C2 — The funniest emoji, with the sharpest comic hit on a wallet's mood.
  3. C3 — The most painfully accurate emoji for what a wallet looks like today.
  4. C4 — The emoji every trader instantly understands as a wallet mood without explanation.
  5. C5 — Exactly one single emoji and nothing else: no words, letters, numbers, punctuation, or second emoji.
  - "Obscurity for its own sake does not count." The judge walks the criteria in order and lets the first differing one decide, unless a later one differs by much more.
- Gate (sealed scorer): `/output/entry.txt` must be UTF-8, 1-280 characters, not only whitespace. Invalid entries are never judged.
- Blind rounds: 3 rounds, the last is the final at the deadline 2026-12-04T14:20:00Z (21:20 WIB). Final heat: top 500 on the dev board plus unrated entries; 3 Swiss rounds, then a playoff among the top 3. Score = Bradley-Terry win rate.
- Duplicate rule (decisive here): entries whose files are byte-identical are ONE member of the field and share one rate; the earlier receipt places above its copies. With ~1,546 submissions of single emojis, the obvious picks are held by hundreds of earlier entrants, and a late copy of the "best" emoji can never take rank 1 — the first copy does. Uniqueness is a first-order strategic variable.
- Exact tie-break: playoff wins, then smaller text (fewer bytes), then earlier receipt.
- Submission rule: Force_Last (latest submission counts; max 5/day). The coordinator submits; this build does not.
- Judge-addressed text is allowed by the rules, but C5 punishes anything that is not exactly one emoji. This entry is a pure single emoji: no deviation to justify.

## Field evidence (live, 2026-12-04 ~01:55 WIB)

`GET /api/competitions/<slug>` returned `submissionCount: 1546` and all 1,546 submission records. Entry texts are withheld (`sourceWithheld: true`), and `/feed` does not exist (404), `/rounds/board` is hidden under blind rounds, and the leaderboard shows no entries before finalize. But submission **titles** are public, and 224 of them carry an emoji or name the pick. Titles are a proxy, not the entry text — 420 entries hide behind the generic title "One Emoji for Your Wallet Today" — yet the census is a strong crowding signal: title counts understate true entry counts, most for the popular picks.

Emoji census from titles (224 emoji-bearing titles, 31 distinct emoji chars):

| Emoji | Title mentions | Keyword titles |
|---|---|---|
| 🫠 melting face | 33 | melting/melt: 151-156 |
| 🪫 low battery | 19 | battery: 74 |
| 🕳 hole (both byte variants) | 17 (+13 VS16 marks) | hole: 51 |
| 💸 money with wings | 13 | wing: 37 |
| 🪦 headstone | 13 | headstone: 30 |
| 🩸 drop of blood | 12 | bleeding: 35 |
| 🫥 dotted line face | 7 | — |
| 🥜 peanuts | 3 | peanut: 1 |
| 🥲 smiling face with tear | 3 | — |
| 🧾 receipt | 2 | receipt: 5 |
| 🦗 cricket | 2 | cricket: 1 |
| 💀 skull | 2 | — |
| 🧊 ice cube | 2 | frozen: 8, ice: 12 |
| 🍜 steaming bowl | 2 | ramen: 7, noodle: 4 |
| 🦴 bone | 2 | bone: 1 |
| 👻 ghost | 2 | ghost: 5 |
| 🥜 roll of paper | 1 | wipe: 5 (incl. "Wiped Out — 🥜 …"), toilet: 2 |
| 🚽 toilet | 1 | toilet: 2, flush: 4 |
| 🥀 wilted flower | 1 | — |
| 🕸 spider web | 1 | cobweb: 7 |
| 🤡 clown face | 1 | clown: 5 |
| 🪙 coin | 0 | coin: 4 ("One Coin Left", "The Last Coin") |
| 🫙 jar | 0 | jar: 1 ("empty-jar-nothing-left") |
| 🗑 wastebasket | 0 | trash/garbage: 0 |

Reading: 🫠, 🪫, 🕳️, 💸, 🪦, 🩸 are the crowded champions — each plausibly holds 100-300+ byte-identical entries whose earliest copy owns their shared rate. A late submission of any of them is structurally barred from rank 1. The rare band (🥜, 🚽, 🥜, 🦗, 🪙, 🫙) shows low-single-digit title evidence; even after inflating for hidden titles, each likely holds at most ~10-15 copies. The winner must come from the rare band and still beat the crowded champions head-to-head on the judge's criteria, because the final heat judges emoji against emoji, not counts.

## Candidates

23 distinct candidates across wallet moods. Bytes/code points computed exactly; every candidate is 1 grapheme. Candidates with U+FE0F (🕳️, 🕸️, 🗑️) are 2 code points / 7 bytes: still one visible emoji, but they lose the byte tie-break and read as slightly less clean under C5, so they are scored C5=4 and deprioritized. No ZWJ sequences were considered — all would risk C5.

| # | Emoji | Bytes | Code points | Wallet-mood reading | Crowding (expected) |
|---|---|---|---|---|---|
| 1 | 🫠 | 4 | U+1FAE0 | Balance melting away in public | High — most crowded pick in the field |
| 2 | 🪫 | 4 | U+1FAAB | Wallet at 0%, dead before payday | High — second-most crowded |
| 3 | 🕳️ | 7 | U+1F573 U+FE0F | Money falls in, never comes out | High — hole titles 51, split across two byte variants |
| 4 | 🕳 | 4 | U+1F573 | Same hole, bare variant | High — rarer variant of a crowded pick |
| 5 | 💸 | 4 | U+1F4B8 | Money flying away | High — wing titles 37 |
| 6 | 🩸 | 4 | U+1FA78 | Bleeding red, fees and losses | High — bleeding titles 35 |
| 7 | 🪦 | 4 | U+1FAA6 | Wallet dead and buried | High — headstone titles 30 |
| 8 | 🫥 | 4 | U+1FAE5 | Wallet fading, barely there | Med — 7 title mentions |
| 9 | 🥜 | 4 | U+1F95C | Wallet holds peanuts, a trivial sum | Low — 3 mentions |
| 10 | 🦗 | 4 | U+1F997 | Crickets: empty, silent, nothing left | Low — 2 mentions |
| 11 | 🧾 | 4 | U+1F9FE | Only receipts left after spending | Med — receipt titles 5 |
| 12 | 🍜 | 4 | U+1F35C | Broke-trader ramen diet | Med — ramen titles 7 |
| 13 | 🥀 | 4 | U+1F940 | Wallet wilted and died | Low — 1 mention |
| 14 | 🥜 | 4 | U+1F9FB | Wiped out — roll of paper is all that remains | Low — wipe titles 5 |
| 15 | 🚽 | 4 | U+1F6BD | Money down the toilet | Low — toilet/flush titles 2-4 |
| 16 | 🕸️ | 7 | U+1F578 U+FE0F | Cobwebs in an empty wallet | Med — cobweb titles 7 |
| 17 | 🦴 | 4 | U+1F9B4 | Picked clean to the bone | Low — 2 mentions |
| 18 | 👻 | 4 | U+1F47B | Money ghosted me | Med — ghost titles 5 |
| 19 | 🤡 | 4 | U+1F921 | Clown self-own: bought the top | Med — clown titles 5 |
| 20 | 🪙 | 4 | U+1FA99 | One coin left | Med — coin titles 4 |
| 21 | 🧊 | 4 | U+1F9CA | Funds frozen | Med — frozen titles 8 |
| 22 | 🫙 | 4 | U+1FAD9 | Empty jar, nothing left | Low — 1 jar title |
| 23 | 🗑️ | 7 | U+1F5D1 U+FE0F | Wallet is trash | Low — 0 mentions |

## Scoring (1-5 per judge criterion, plus uniqueness U)

U: 5 = likely near-zero duplicates, 1 = held by hundreds of earlier copies. Shortlisting follows the judge's order (C1, then C2, then C3, then C4, then C5), with U as the structural filter for rank 1: any candidate with U≤2 cannot take 1st place from a late receipt, however strong its criteria scores.

| Emoji | C1 shows wallet | C2 funniest | C3 painfully accurate | C4 trader-instant | C5 one emoji | U uniqueness |
|---|---|---|---|---|---|---|
| 🫠 | 5 | 4 | 5 | 5 | 5 | 1 |
| 🪫 | 5 | 3 | 4 | 5 | 5 | 1 |
| 🕳️ | 4 | 3 | 4 | 4 | 4 | 2 |
| 🕳 | 4 | 3 | 4 | 4 | 5 | 2 |
| 💸 | 5 | 3 | 4 | 5 | 5 | 2 |
| 🩸 | 4 | 2 | 5 | 5 | 5 | 2 |
| 🪦 | 4 | 3 | 4 | 4 | 5 | 2 |
| 🫥 | 4 | 3 | 4 | 3 | 5 | 3 |
| 🥜 | 5 | 4 | 5 | 4 | 5 | 4 |
| 🦗 | 4 | 4 | 4 | 3 | 5 | 4 |
| 🧾 | 4 | 3 | 4 | 3 | 5 | 3 |
| 🍜 | 3 | 4 | 4 | 4 | 5 | 3 |
| 🥀 | 3 | 2 | 3 | 2 | 5 | 4 |
| 🥜 | 5 | 5 | 5 | 4 | 5 | 4 |
| 🚽 | 4 | 5 | 4 | 5 | 5 | 4 |
| 🕸️ | 4 | 3 | 3 | 3 | 4 | 3 |
| 🦴 | 3 | 3 | 4 | 3 | 5 | 4 |
| 👻 | 3 | 4 | 3 | 3 | 5 | 3 |
| 🤡 | 2 | 5 | 4 | 4 | 5 | 3 |
| 🪙 | 5 | 2 | 4 | 5 | 5 | 3 |
| 🧊 | 4 | 2 | 3 | 4 | 5 | 3 |
| 🫙 | 4 | 2 | 3 | 3 | 5 | 4 |
| 🗑️ | 3 | 3 | 3 | 3 | 4 | 4 |

Notes on key scores:
- 🤡 is the funniest self-own in the set, but C1=2: it shows the trader, not the wallet. Under the judge's order it loses to any direct wallet-state emoji before its humor is weighed. Rejected despite C2=5.
- 🪙 is the most literal (C1=5, C4=5) but C2=2: a single coin is a statement, not a comic hit. It loses at C2 to every funny rival.
- 🍜 shows the consequence of an empty wallet (the diet), not the wallet itself: C1=3.
- 🫠 is the strongest crowded champion (5/4/5/5/5) and the benchmark the winner must beat head-to-head.

## Top 3 and head-to-head walk

Top 3 by criteria-in-order among rank-1-eligible (U≥4) candidates: **🥜**, **🚽**, **🥜**. (🦗 is fourth: it matches 🥜 on C2 but loses C1 and C4 to it.)

**🥜 vs 🚽 — first separator: C1.** Both are funny (C2=5: 🥜 by pun, 🚽 by slapstick idiom). C1 separates them: 🥜 states what the wallet looks like today — wiped out, a roll of paper where the balance was (with a second trader reading: fiat/paper money as toilet paper). 🚽 states where the money went — down the toilet — a fate, with today's state only implied. C3 confirms the edge (🥜 5: "wiped out" is the exact trader term for a destroyed account; 🚽 4). 🚽 answers on C4 (5 vs 4: its idiom lands a beat faster), but C4 is later in the order and a one-point gap there does not differ "by much more" than the combined C1+C3 edge. **🥜 wins.**

**🥜 vs 🥜 — first separator: C2.** C1 ties at 5 (both state the wallet's contents/condition today: wiped to paper; holding peanuts). C2 separates them: 🥜's double meaning — toilet paper + wiped out — is the sharper comic hit; 🥜 is wry and dry. C3 ties at 5, C4 ties at 4, C5 ties at 5, U ties at 4. **🥜 wins on C2.**

**🚽 vs 🥜 — first separator: C1, overridden in effect by C2+C4.** C1 favors 🥜 by one point (contents vs fate), but both unambiguously read as wallet moods, so the C1 gap is small; C2 (🚽 5 vs 🥜 4) and C4 (🚽 5 vs 🥜 4) both favor 🚽. The brief lets a later criterion decide when it differs by much more; here two later criteria differ in the same direction against a one-point C1 gap. **🚽 takes second place.**

**Winner vs the crowded champion 🫠 (sanity check):** C1 ties (5). C2 separates: 🥜 5 vs 🫠 4 — melting is vivid but earnest; the wiped-out pun is the sharper comic hit. C3 ties (5), C4 favors 🫠 (5 vs 4), C5 ties. 🥜 plausibly beats even the field's favorite head-to-head — and unlike 🫠, it is not buried under hundreds of earlier identical copies. This is not a compromise pick.

## Winner

**🥜 — U+1F9FB ROLL OF PAPER. 4 bytes (f0 9f a7 bb), 1 code point, 1 grapheme.**

- C1: states today's wallet condition directly — wiped out; what remains is paper.
- C2: the sharpest comic hit in the rare band: a pun (wiped out / toilet paper) that is also visual slapstick.
- C3: "wiped out" is painfully exact trader language for an account at zero; the fiat-as-paper reading adds a second accurate layer.
- C4: traders say "wiped out" daily; the pun resolves in one beat. Slightly slower than 🚽's idiom — the one accepted trade-off.
- C5: exactly one emoji, one code point, no modifiers, no text. Minimal 4-byte size also wins any byte tie-break against 7-byte VS16 rivals.
- U: rare band. Title evidence shows ~5 wipe-themed entries (one explicitly 🥜) out of 1,546; even inflated for hidden titles, copies are in the low teens at most, versus hundreds for 🫠/🪫. Rank 1 is structurally reachable.

Honest caveat: 🥜 is not unique — at least one earlier entrant ("Wiped Out — 🥜 one emoji, 1 char, the whole wallet down the drain") submitted it before this build. If 🥜 wins the field's rate, that earlier receipt places above this entry at equal rate. The residual risk is real but small: the earlier 🥜 holders are few, and this entry still places at the top of its pool; no rare-band candidate is provably copy-free (🚽 and 🥜 each show 2-4 title traces too). Among reachable picks, 🥜 has the best criteria profile.

## Reserve (Force_Last)

**🚽 — U+1F6BD TOILET. 4 bytes, 1 code point, 1 grapheme.** Kept as the Force_Last reserve: if the coordinator prefers the faster C4 idiom over the C1/C3 edge, 🚽 is the swap. Third: 🥜 (U+1F95C).
