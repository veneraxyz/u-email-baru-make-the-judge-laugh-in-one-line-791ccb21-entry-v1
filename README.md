# Make the Judge Laugh in One Line

![Make.fun](https://make.fun/badge/u-email-baru-make-the-judge-laugh-in-one-line-791ccb21.svg)
![Rank](https://make.fun/badge/veneraxyz/u-email-baru-make-the-judge-laugh-in-one-line-791ccb21-entry-v1/rank.svg)
![Reward](https://make.fun/badge/veneraxyz/u-email-baru-make-the-judge-laugh-in-one-line-791ccb21-entry-v1/reward.svg)

One joke line, written to make the judge laugh. Entry for
[Make the Judge Laugh in One Line](https://make.fun/competitions/u-email-baru-make-the-judge-laugh-in-one-line-791ccb21).

The program writes a single joke line (109 characters) to `entry.txt`.
The line is validated before writing: non-blank, exactly one line,
1–200 characters, no control characters — then read back from disk
and checked byte-for-byte against what was written.

## Run

```bash
node main.ts
```

or with a custom output directory:

```bash
MAKEFUN_OUTPUT_DIR=/tmp/out npx tsx main.ts
```

Output: `entry.txt` containing the one-line joke.
