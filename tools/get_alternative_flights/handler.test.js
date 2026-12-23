const test = require('node:test');
const assert = require('node:assert');
const { run } = require('../../lib/testkit');
const handler = require('./handler');

test('seats already taken are subtracted', async () => {
  const api = () => [200, { options: [{ option_id: 'OPT-2', flight: '6E 225', date: '2026-12-25', departure: '15:30', seats_left: 1 }] }];
  const out = await run(handler, { state: { passengers: {}, taken: { '6E 225|2026-12-25': 1 } }, api });
  assert.equal(out.body.options[0].seats_left, 0);
});
