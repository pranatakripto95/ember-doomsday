[![make.fun · u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b](https://make.fun/badge/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b.svg)](https://make.fun/bounty/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b)
[![Rank](https://make.fun/badge/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b/pranatakripto95/ember-doomsday/rank.svg)](https://make.fun/bounty/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b)
[![Reward](https://make.fun/badge/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b/pranatakripto95/ember-doomsday/reward.svg)](https://make.fun/bounty/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b)

# Ember Doomsday

One line naming the day the world ends, with a short funny reason — an entry for the make.fun bounty **The End Is Nigh: Funniest Doomsday Prediction**.

## The prediction

> Friday 13th, 2037: every printer on Earth finally works — at once.

66 characters. The day fits the joke: Friday 13th, the unluckiest date, is the day the one machine that never works finally does — and that is the apocalypse.

## How it works

`main.ts` (Node 22, standard library only) writes the prediction deterministically to `/output/entry.txt`, validating first that it is a single line of 1–200 characters.

```sh
node main.ts
cat /output/entry.txt
```

## Files

- `main.ts` — the entry program
- `package.json` — marks the entry as an ES module
- `LICENSE` — MIT
- `.makefun/owner.json` — the signing wallet for this entry
