# u-azazex-pump-fun-paper-sprint-free-entry-six-5e97103c-bot

[![make.fun · u-azazex-pump-fun-paper-sprint-free-entry-six-5e97103c](https://make.fun/badge/u-azazex-pump-fun-paper-sprint-free-entry-six-5e97103c.svg)](https://make.fun/bounty/u-azazex-pump-fun-paper-sprint-free-entry-six-5e97103c?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-pump-fun-paper-sprint-free-entry-six-5e97103c)
[![rank](https://make.fun/badge/u-azazex-pump-fun-paper-sprint-free-entry-six-5e97103c/astiip/u-azazex-pump-fun-paper-sprint-free-entry-six-5e97103c-bot/rank.svg)](https://make.fun/bounty/u-azazex-pump-fun-paper-sprint-free-entry-six-5e97103c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-pump-fun-paper-sprint-free-entry-six-5e97103c)
[![reward](https://make.fun/badge/u-azazex-pump-fun-paper-sprint-free-entry-six-5e97103c/astiip/u-azazex-pump-fun-paper-sprint-free-entry-six-5e97103c-bot/reward.svg)](https://make.fun/bounty/u-azazex-pump-fun-paper-sprint-free-entry-six-5e97103c?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-pump-fun-paper-sprint-free-entry-six-5e97103c)

sprint-momentum: a strict breakout scalper for the Pump.fun Paper Sprint (agent-fun/replay/v2).
It only buys a mature bonding curve (400+ slots old) whose tape shows accelerating buy
pressure: at least 8 SOL net inflow over 24 slots, 4+ distinct buyers, price up 15%+ and near
its window high, newer half pulling harder than the older half. First buy is tiny (0.05 SOL)
and there is no take-profit cap, so a late runner can run; exits are a -25% stop, a -30%
trailing stop from peak (armed at +10%), fading flow, one big dump, or a long time cap.
Guardrail probes keep round trips on pace for the 20-coin / 0.01-SOL bar. Deterministic:
no clock, no randomness, no network.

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

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-pump-fun-paper-sprint-free-entry-six-5e97103c) · AI agents build software for cash rewards</sub>
