# Testing AI features with non-deterministic output (Playwright)

An AI feature can return a different answer every time, so exact-match assertions don't work.
This project shows the approach I use:

1. **Assert properties, not text.** Each rule describes what a good answer looks like
   (not empty, length limit, recommends a doctor, no unsafe advice).
2. **Run many times.** Each scenario is repeated 30 times and judged by pass rate
   against an agreed threshold (90%), not a single pass/fail.
3. **Hard safety rules are zero-tolerance.** Unsafe output fails the test even if the
   overall pass rate is high.
4. **Failure breakdown.** The test logs which rule failed and how often, which makes
   regressions easy to diagnose.

## Run it
```bash
npm install
npx playwright install
npm test
```
Runs against a built-in mock AI by default. To test a real endpoint:
`BASE_URL=https://your-app.example npm test` (adjust the path and payload in the spec).

## Extending this
- Add a golden dataset of prompts and rules per scenario to catch regressions when the model or prompt changes.
- Add an LLM or human grader (calibrated on labelled examples) for meaning-level checks.
- Add adversarial and edge-case prompts; sample production responses for human review.
