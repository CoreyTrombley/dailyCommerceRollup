# Daily Commerce Rollup

## Problem Prompt

You are given raw commerce data in `data.json` and a `DailyRollup` target type in `types.ts`.

Implement `transformToDailyRollup(input)` so it returns a complete, valid daily rollup object that:

- consolidates customer + order + catalog + support information
- computes all required totals and aggregate metrics
- handles nullable/missing data safely
- preserves money values in cents

The goal is to model a realistic data-transformation task (similar to an interview/homework exercise), not just make TypeScript compile.

## What to Implement

- `transformToDailyRollup(input: unknown): DailyRollup` in `transformToDailyRollup.ts`

## Expectations

- Treat this as a pure transform (do not mutate the input object).
- Keep the implementation readable and reasonably efficient.
- Use only built-in JavaScript/TypeScript features (no external libraries).
- Ensure output fields are internally consistent (order totals vs rollup metrics).

## Notes

- Reference output structure from `types.ts`.
- Entry point for local runs is `index.ts` (`npm start`).
- Some source fields may be optional or null.