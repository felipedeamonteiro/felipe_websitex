import { initBotId } from 'botid/client/core';

// BotID only works on Vercel. Every route listed here must call checkBotId()
// in its handler, and every handler that calls it must be listed here.
if (process.env.BOTID_ENABLED === '1') {
  initBotId({ protect: [{ path: '/api/contact', method: 'POST' }] });
}
