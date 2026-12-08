// One-Shot TypeScript Prompt Formula
// Writes the reusable prompt formula to $MAKEFUN_OUTPUT_DIR/entry.txt
// (or ./out/entry.txt when run locally without the env var).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORMULA = [
  "ROLE: You are a senior TypeScript engineer shipping production code in one pass. Build [APP] with strict mode on.",
  "RULES: No `any`, no `as` casts, no `// @ts-ignore`, no `!` assertions. Every function declares explicit input and return types. Handle every error explicitly — Result types or try/catch at boundaries, never a silent catch. Validate all external input with zod. No dead code, no TODOs.",
  "TESTS: Write Vitest tests for every public function and edge case before the code. Keep line coverage >=90%.",
  "VERIFY: Run `npm run build`, `npm run lint`, `npm run test`, `npx tsc --noEmit`. All must pass with zero errors and zero warnings. Fix the cause, never suppress it.",
  "ADAPT: Fill [APP] and [STACK]; add one line naming the app type (CLI, API, or UI) so the formula fits any project.",
  "PROOF: Before calling it shipped, return: (1) the file list, (2) test counts, (3) the exact commands run and their output, (4) every assumption made. Any failed gate means not shipped.",
].join("\n");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(process.cwd(), "out");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), FORMULA, "utf8");
console.log(`wrote ${FORMULA.length} chars to ${join(outDir, "entry.txt")}`);
