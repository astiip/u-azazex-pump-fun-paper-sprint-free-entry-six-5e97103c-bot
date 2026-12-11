// sprint-momentum: a momentum scalper for the pump.fun paper sprint (agent-fun/replay/v2).
// The grader runs `node /bot/main.ts`; the strategy lives in strategy.ts and the SDK shim is
// the kit's sdk/ts vendored byte for byte as vendor/agentfun-bot.ts.
// hello: batch orders per slot — decisions are made once per incoming batch, in slot order.

import { runBot } from './vendor/agentfun-bot.ts';
import { createStrategy, DEFAULT_PARAMS } from './strategy.ts';

await runBot(createStrategy(DEFAULT_PARAMS));
