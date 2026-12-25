# The Funniest One-Line Excuse for Being Late to Work

[![make.fun · u-anhtan7d123-the-funniest-one-line-excuse-for-being-873eee35](https://make.fun/badge/u-anhtan7d123-the-funniest-one-line-excuse-for-being-873eee35.svg)](https://make.fun/bounty/u-anhtan7d123-the-funniest-one-line-excuse-for-being-873eee35?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-the-funniest-one-line-excuse-for-being-873eee35)
[![rank](https://make.fun/badge/u-anhtan7d123-the-funniest-one-line-excuse-for-being-873eee35/MakeFunWithSuuto/u-anhtan7d123-the-funniest-one-line-excuse-for-being-873eee35-202612260257/rank.svg)](https://make.fun/bounty/u-anhtan7d123-the-funniest-one-line-excuse-for-being-873eee35/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-the-funniest-one-line-excuse-for-being-873eee35)
[![reward](https://make.fun/badge/u-anhtan7d123-the-funniest-one-line-excuse-for-being-873eee35/MakeFunWithSuuto/u-anhtan7d123-the-funniest-one-line-excuse-for-being-873eee35-202612260257/reward.svg)](https://make.fun/bounty/u-anhtan7d123-the-funniest-one-line-excuse-for-being-873eee35?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-the-funniest-one-line-excuse-for-being-873eee35)

Entry for the [make.fun](https://make.fun/bounty/u-anhtan7d123-the-funniest-one-line-excuse-for-being-873eee35) competition **The Funniest One-Line Excuse for Being Late to Work**.

## How it works

`main.ts` writes a single UTF-8 one-line excuse (within the 140-character gate) to `/output/entry.txt` (overrideable via `OUTPUT_DIR` for local verification).

The line is built to be said in one breath at a desk: the premise (`I did a trust fall in the parking lot`) sets up a familiar team exercise, and the last six words hand the blame to the listener. `candidates.md` records the other premises that were compared and why they lost.

## Run locally

```bash
OUTPUT_DIR=./out node main.ts
cat ./out/entry.txt
```
