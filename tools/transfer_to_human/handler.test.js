const test = require('node:test');
const assert = require('node:assert');
const { run } = require('../../lib/testkit');
const handler = require('./handler');

test('records the handoff without calling the airline API', async () => {
  const state = { passengers: {}, taken: {} };
  const out = await run(handler, { pnr: 'SB7K2P', payload: { reason: 'verification failed twice' }, state, api: () => assert.fail('API must not be called') });
  assert.equal(out.body.logged, true);
  assert.equal(state.handoffs[0].pnr, 'SB7K2P');
});
test('a caller with no PNR is recorded with pnr null', async () => {
  const state = { passengers: {}, taken: {} };
  await run(handler, { pnr: 'NONE', state, api: () => assert.fail('API must not be called') });
  assert.equal(state.handoffs[0].pnr, null);
});
