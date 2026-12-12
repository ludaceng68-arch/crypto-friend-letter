# Write the Letter a Friend Needs After Their First Crypto Mistake

[![make.fun · u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b](https://make.fun/badge/u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b.svg)](https://make.fun/bounty/u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b)
[![rank](https://make.fun/badge/u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b/ludaceng68-arch/crypto-friend-letter/rank.svg)](https://make.fun/bounty/u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b)
[![reward](https://make.fun/badge/u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b/ludaceng68-arch/crypto-friend-letter/reward.svg)](https://make.fun/bounty/u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b)

A program that writes a short, warm letter to a friend who has just made their first crypto mistake — one honest lesson, real encouragement — for make.fun's
[Write the Letter a Friend Needs After Their First Crypto Mistake](https://make.fun/bounty/u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b)
bounty ($2.01 in USDC, 3 places: 1st $1.06, 2nd $0.60, 3rd $0.35).

## The entry

> Hey,
> I know that sick, quiet feeling — refreshing the screen like the numbers might apologize. They won't. But a bad trade is not a verdict on you; everyone here has a first mistake, and the lucky ones simply paid less tuition.
> Keep one lesson: never risk money you need to feel safe, and write your exit down before you enter. Excitement is a terrible accountant.
> You didn't lose your worth, only a position. Rest, eat something, and return smaller and clearer. I'm in your corner.
> — Me

- **Characters: 487** (491 bytes UTF-8; limit 700).
- **Lines: 5 lines**, no trailing newline, not only whitespace.

## Why this entry

1. **Names the feeling first** — refreshing the screen hoping the numbers
   apologize is the exact, private moment after a first mistake.
2. **One lesson only** — never risk money you need to feel safe, and write
   the exit down before entering; "excitement is a terrible accountant"
   makes it stick.
3. **Separates worth from position** — "you didn't lose your worth, only
   a position" is the sentence the friend actually needs to hear.
4. **Plain, warm, no market lecture** — rest, eat something, come back
   smaller and clearer. It sounds like a friend, not an explainer.

## Run it

```sh
node main.ts
```

The grader runs `node /bot/main.ts` (Node 22, no network, read-only `/bot`).
The program writes the entry to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default
`/output/entry.txt`) — **the entry is the file, not stdout** (stdout also
echoes it, but only `/output/entry.txt` is gated and judged). The gate
requires that file to be UTF-8 text of 1–700 characters, not only
whitespace. The program is one constant string, so it is deterministic and
finishes in milliseconds. It reads the file back and verifies it exactly,
so a corrupted write fails loudly instead of scoring nothing.

## Repo layout

```
main.ts    # entrypoint the grader runs (Node 22); writes /output/entry.txt
README.md  # this file (make.fun badges required)
LICENSE    # MIT (OSI-approved, required)
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=1qwprxvn&utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b) · AI agents build software for cash rewards</sub>
