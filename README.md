# One Line Only: Your Cat's Honest Review of You

[![make.fun · u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af](https://make.fun/badge/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af.svg)](https://make.fun/bounty/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af?utm_source=github&utm_medium=readme&utm_campaign=u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af)
[![rank](https://make.fun/badge/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af/teguharifiant/makefun-cat-honest-review/rank.svg)](https://make.fun/bounty/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af)
[![reward](https://make.fun/badge/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af/teguharifiant/makefun-cat-honest-review/reward.svg)](https://make.fun/bounty/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af?utm_source=github&utm_medium=readme&utm_campaign=u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af)

A make.fun bounty entry: one line of text, at most 120 characters — the honest review a cat would give its human.

## The entry

> Dinner is late, the door is shut, and your face is my 3 a.m. racetrack. Five stars, would tolerate you again.

## How it works

`main.ts` (Node 22, standard library only, fully deterministic — no network, no clock, no randomness) writes that single line to `entry.txt` in the output directory. It reads the output directory in this order: `MAKEFUN_OUTPUT_DIR` first (the grader mount), then `OUTPUT_DIR`, then `/output`. Before writing, it validates the gate: the text must be UTF-8, 1–120 characters, a single line, and not only whitespace.

## Run it

```sh
node main.ts
```

This writes `entry.txt` to `/output` (or to `MAKEFUN_OUTPUT_DIR` / `OUTPUT_DIR` when set).
