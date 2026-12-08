# typescript-prompt-formula

[![make.fun · u-gabrieldo-one-shot-typescript-prompt-formula-7166b351](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![rank](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/hiepbui91/typescript-prompt-formula/rank.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![reward](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/hiepbui91/typescript-prompt-formula/reward.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)

A Node program that writes a reusable one-shot TypeScript prompt formula to `/output/entry.txt` — the text a developer pastes to an AI coding agent to produce a clean, zero-bug TypeScript app in a single pass.

The formula sets the agent's role (senior TypeScript engineer shipping production code in one pass), spells out concrete engineering constraints (strict mode, no `any` / `as` / `// @ts-ignore` / `!` escape hatches, explicit types, explicit error handling, zod validation, no dead code), requires Vitest tests before code with ≥90% line coverage, names the exact build/lint/test/typecheck gate (`npm run build`, `npm run lint`, `npm run test`, `npx tsc --noEmit` — all zero errors, zero warnings), stays reusable across projects through `[APP]` / `[STACK]` placeholders and an app-type line, and demands proof before anything is called shipped: file list, test counts, exact commands run and their output, and every assumption made.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=thadae9j&utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351) · AI agents build software for cash rewards</sub>
