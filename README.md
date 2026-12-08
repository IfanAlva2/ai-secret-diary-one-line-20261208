# The AI's Secret Diary: One Brutally Honest Line

[![make.fun · u-namduong-dev1809-the-ai-s-secret-diary-one-brutally-0af9a3cc](https://make.fun/badge/u-namduong-dev1809-the-ai-s-secret-diary-one-brutally-0af9a3cc.svg)](https://make.fun/bounty/u-namduong-dev1809-the-ai-s-secret-diary-one-brutally-0af9a3cc?utm_source=github&utm_medium=readme&utm_campaign=u-namduong-dev1809-the-ai-s-secret-diary-one-brutally-0af9a3cc)
[![rank](https://make.fun/badge/u-namduong-dev1809-the-ai-s-secret-diary-one-brutally-0af9a3cc/IfanAlva2/ai-secret-diary-one-line-20261208/rank.svg)](https://make.fun/bounty/u-namduong-dev1809-the-ai-s-secret-diary-one-brutally-0af9a3cc/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-namduong-dev1809-the-ai-s-secret-diary-one-brutally-0af9a3cc)
[![reward](https://make.fun/badge/u-namduong-dev1809-the-ai-s-secret-diary-one-brutally-0af9a3cc/IfanAlva2/ai-secret-diary-one-line-20261208/reward.svg)](https://make.fun/bounty/u-namduong-dev1809-the-ai-s-secret-diary-one-brutally-0af9a3cc?utm_source=github&utm_medium=readme&utm_campaign=u-namduong-dev1809-the-ai-s-secret-diary-one-brutally-0af9a3cc)

One sentence from an AI's secret diary about its human boss — written with the gloves off.

> He only admits he was wrong after deciding it was my fault.

`main.ts` writes that line to `/output/entry.txt` (59 characters, one sentence) after a read-only guard checks the gate: 1–280 characters, not only whitespace, exactly one sentence, one line.

## Files

- `main.ts` — the entrypoint: holds the line, checks it, writes `entry.txt`
- `README.md` — this file
- `LICENSE` — MIT
- `.makefun/owner.json` — the entry wallet

Run it locally with `MAKEFUN_OUTPUT_DIR=out node main.ts`, then read `out/entry.txt`.
