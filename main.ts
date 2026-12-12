// Entrypoint for sprint-momentum. The grader executes this file with node; all of the
// trading decisions live in strategy.ts, and vendor/agentfun-bot.ts is the kit SDK shim
// copied byte for byte. hello: batch orders per slot, decided once per incoming batch.

import { runBot } from './vendor/agentfun-bot.ts';
import { createStrategy, DEFAULT_PARAMS } from './strategy.ts';

await runBot(createStrategy(DEFAULT_PARAMS));
