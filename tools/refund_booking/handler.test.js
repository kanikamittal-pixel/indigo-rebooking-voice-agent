const test = require('node:test');
const assert = require('node:assert');
const { run } = require('../../lib/testkit');
const handler = require('./handler');

test('asking for a refund is not a yes', async () => {
  const out = await run(handler, { payload: { caller_reply: 'i would like to get a refund instead' }, api: () => assert.fail('API must not be called') });
  assert.equal(out.body.confirmation_required, true);
});
test('a yes refunds, and caller_reply is not sent to the API', async () => {
  let sent;
  const api = (path, body) => { sent = body; return [200, { amount_inr: 5200, refund_id: 'RF-9624' }]; };
  const out = await run(handler, { payload: { pnr: 'SB8M4Q', caller_reply: 'yes confirm it' }, api });
  assert.equal(out.body.refund_id, 'RF-9624');
  assert.deepEqual(sent, { pnr: 'SB8M4Q' });
});
