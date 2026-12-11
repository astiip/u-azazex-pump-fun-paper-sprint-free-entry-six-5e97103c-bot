# sprint-momentum

Momentum scalper for the Pump.fun Paper Sprint (agent-fun/replay/v2).

## Strategy

Buy a bonding curve only once it is mature (past `minAge` slots since creation) and its
recent tape shows accelerating buy pressure: net SOL flowing in over a short window, several
distinct buyers, price up and near its window high, with the newer half of the window pulling
harder than the older half. First buy is small (0.05 SOL); pyramid into strength only, up to
1.2 SOL per position. Sell whole on stop-loss (-15%), take-profit (+35%), trailing stop
(-25% from peak, armed at +10%), fading flow, one big dump, or a time cap. Guardrail probes
keep fills/coins on pace so the entry always clears the 20-coin / 0.01-SOL round-trip bar.

Deterministic by construction: no clock, no randomness, no network; iteration only over
insertion-ordered maps fed by the batch stream, so two runs log identical actions.

## Files

- `main.ts` — entrypoint (runs the bot).
- `strategy.ts` — the strategy (all trading logic).
- `vendor/agentfun-bot.ts` — the kit's SDK shim, vendored byte for byte.
- `tools/` — offline backtest / sweep helpers from the kit's pilot (local use only;
  the grader never runs them).

## Local checks

```
node tools/backtest.ts <kit dir>
node tools/sweep.ts <kit dir> '{}' '{"takeProfit":[0.25,0.35,0.5]}'
```
