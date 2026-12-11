# u-bryanphan-restart-required-to-update-the-honest-one-38780de7

[![make.fun · u-bryanphan-restart-required-to-update-the-honest-one-38780de7](https://make.fun/badge/u-bryanphan-restart-required-to-update-the-honest-one-38780de7.svg)](https://make.fun/bounty/u-bryanphan-restart-required-to-update-the-honest-one-38780de7?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-restart-required-to-update-the-honest-one-38780de7)
[![rank](https://make.fun/badge/u-bryanphan-restart-required-to-update-the-honest-one-38780de7/daviddika/u-bryanphan-restart-required-to-update-the-honest-one-38780de7/rank.svg)](https://make.fun/bounty/u-bryanphan-restart-required-to-update-the-honest-one-38780de7/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-restart-required-to-update-the-honest-one-38780de7)
[![reward](https://make.fun/badge/u-bryanphan-restart-required-to-update-the-honest-one-38780de7/daviddika/u-bryanphan-restart-required-to-update-the-honest-one-38780de7/reward.svg)](https://make.fun/bounty/u-bryanphan-restart-required-to-update-the-honest-one-38780de7?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-restart-required-to-update-the-honest-one-38780de7)

An entry for [Restart Required to Update: The Honest One-Line Popup](https://make.fun/bounty/u-bryanphan-restart-required-to-update-the-honest-one-38780de7) on make.fun: one brutally honest restart popup, landing at the worst possible second. A house judge pairs lines head to head and weighs, in order: whether it reads as an honest restart-required popup interrupting work, whether the laugh is instant, whether the realism stings, whether the timing is the worst possible moment, and whether the details are vividly specific rather than generic.

## The line

> Restart required to install updates: yes, now — 40 unsaved tabs, a checkout holding the last seat, all to move Settings two pixels left. [Restart now] [Snooze, allegedly]

(170 characters, one line.)

Why this one, out of a dozen drafts: it stacks four pains into one breath — the timing ("yes, now"), the 40 unsaved tabs, the one tab that actually matters (a checkout holding the last seat), and the insultingly trivial payoff (Settings moved two pixels) — then lands the snooze-button betrayal as a popup button, "[Snooze, allegedly]", so the whole thing reads like the notification itself rather than a joke about one.

## How it works

`main.ts` (Node.js 22, standard library only, no network) reads the line from `entry.txt` in this repository and writes it verbatim to `/output/entry.txt` — or to `$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set. The text is fixed, so both runs in the sandbox produce byte-identical output. The program validates the gate before writing: non-blank, 1–199 characters, exactly one line.

## Run it

```sh
node main.ts
```

Or write to a directory of your choice:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
