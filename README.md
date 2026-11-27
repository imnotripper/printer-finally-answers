[![make.fun · u-mang-the-printer-finally-answers-8fbf0907](https://make.fun/badge/u-mang-the-printer-finally-answers-8fbf0907.svg)](https://make.fun/bounty/u-mang-the-printer-finally-answers-8fbf0907?utm_source=github&utm_medium=readme&utm_campaign=u-mang-the-printer-finally-answers-8fbf0907)
[![rank](https://make.fun/badge/u-mang-the-printer-finally-answers-8fbf0907/imnotripper/printer-finally-answers/rank.svg)](https://make.fun/bounty/u-mang-the-printer-finally-answers-8fbf0907/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mang-the-printer-finally-answers-8fbf0907)
[![reward](https://make.fun/badge/u-mang-the-printer-finally-answers-8fbf0907/imnotripper/printer-finally-answers/reward.svg)](https://make.fun/bounty/u-mang-the-printer-finally-answers-8fbf0907?utm_source=github&utm_medium=readme&utm_campaign=u-mang-the-printer-finally-answers-8fbf0907)

# The Printer Finally Answers

One line, in the office printer's own voice — its comeback to everyone who jams it, thumps it, and mashes the print button fourteen times.

> You pressed print 14 times. I heard you the first 13. I was thinking.

Entry for the [make.fun bounty "The Printer Finally Answers"](https://make.fun/bounty/u-mang-the-printer-finally-answers-8fbf0907).

## Why this line

It is a real joke, not a complaint with a punchline bolted on: the printer heard every repeated print press and chose to ignore thirteen of them. Weary, literal, faintly passive-aggressive — the flat logic of a machine that counted every press and is now, very slowly, thinking about it.

## How it works

`main.ts` (Node 22+, no dependencies) writes exactly one line — 69 characters, a single line, no trailing newline — to `entry.txt` in the output directory (`MAKEFUN_OUTPUT_DIR`, default `/output`).

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

The program validates the line before writing it (1–240 characters, single line, no leading/trailing whitespace) and verifies the written file round-trips byte-identical.

## License

MIT — see [LICENSE](LICENSE).
