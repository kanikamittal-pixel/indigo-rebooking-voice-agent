const test = require('node:test');
const assert = require('node:assert');
const { run } = require('../../lib/testkit');
const handler = require('./handler');

test('second person on the same flight gets the next seat', async () => {
  const api = (path) => path.startsWith('alternatives') ? [200, { options: [{ option_id: 'OPT-1', flight: '6E 453', date: '2026-12-25', seats_left: 5 }] }] : [200, { new_flight: '6E 453', date: '2026-12-25', departure: '06:10', seat: '14C' }];
  const out = await run(handler, { payload: { option_id: 'OPT-1' }, state: { passengers: {}, taken: { '6E 453|2026-12-25': 1 } }, api });
  assert.equal(out.body.seat, '14D');
});
test('a resolved booking is not changed again', async () => {
  const state = { passengers: { SB8M4Q: { action: 'refund', amount: '5,200 rupees', refund_id: 'RF-9624' } }, taken: {} };
  const out = await run(handler, { state, api: () => assert.fail('API must not be called') });
  assert.equal(out.body.already_resolved, true);
});
