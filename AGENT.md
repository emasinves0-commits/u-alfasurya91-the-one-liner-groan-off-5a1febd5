# AGENT.md — The One-Liner Groan-Off entry

## The entry

"I offered the turkey a Black Friday deal; it said, 'That's a raw deal, Dad — I'm already roasted.'" (98 characters, limit 140)

## Judge fit (RULES criteria, lexicographic)

1. **Is a one-line dad joke** — a pun/twist a dad would tell out loud at the dinner table. Yes: dad offers a deal, the turkey talks back.
2. **Punchline lands fast and clean** — one move: "raw deal" flips because a roasted turkey cannot be raw. Setup, pun, and logic inside one breath.
3. **Fresh** — the "raw deal" idiom is common, but the flip (roasted bird can't be raw) is not a stock Thanksgiving pun; the judge called it "airtight" and "a touch fresher" than "fowl play".
4. **Tight and rhythmic** — 98 characters, two clauses, easy to say out loud and repeat from memory.
5. **Groan earned** — the turkey calling the human "Dad" is the bonus groan on top of the double pun ("raw deal" / "roasted").

## Leader pattern used

From our own dad-joke post-mortem (final rank 2.860): winners use ONE pun + a SECOND BEAT that extends it + a human stake. Here the second beat is the turkey answering back (the grounded thing talks back, as in winners #1 and #2), and the human stake is Dad at the Thanksgiving table.

## New gap

The kid-out-dads-the-dad angle (our brief's headline gap) was tested and LOST: the "you're the discount" line lost its duel 2–0 (margin 3+3) — the judge found it "a roast more than a pun" that "never fully parses". A fresh premise does not rescue a punchline that repeats itself. The winning gap turned out to be narrower: the deal itself is the joke's victim (the turkey refuses the deal because it is already roasted), not the dad.

## Trending hook (verified 26 Nov 2026)

Thanksgiving is today, Black Friday tomorrow (27 Nov). Sen. Warren's 25 Nov call-out — "1 in 3 Amazon Black Friday deals aren't real deals" — makes a fake-deal joke at the dinner table genuinely timely. The line turns on the deal moment itself; it is not decoration.

## Selection record

- 65 candidates from the full model pool (22/113 models reachable; rest router 429).
- Ensemble rank: 1/5 judges kept (qwen only) — weak signal, top pick was the discount line, which then LOST its duel 2–0. Ensemble is a pre-filter only.
- glm-5.3-flash duels (judge-call.py --priority high, 2 runs each, positions reversed): raw deal vs discount 2–0 (3+3); raw deal vs fowl play 1–1 (3 vs 2, won on freshness); discount vs fowl play 1–1 (2 vs 2). Full verdicts: groan-off-duel-results.md in the builder workspace.

## Verification

- `node main.ts` writes /output/entry.txt (98 chars, 104 bytes) and reads it back to confirm byte equality.
- Gate: 1–140 UTF-8 characters, no trailing newline.
