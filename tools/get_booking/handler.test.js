const test = require('node:test');
const assert = require('node:assert');
const { run } = require('../../lib/testkit');
const handler = require('./handler');

test('a PNR heard with N instead of M is corrected', async () => {
  const api = (path) => path.includes('pnr=SB8M4Q') ? [200, { pnr: 'SB8M4Q', passenger_name: 'Vivek Gupta' }] : [404, {}];
  const out = await run(handler, { pnr: 'SB8N4Q', query: { pnr: 'SB8N4Q', last_name: 'Gupta' }, api });
  assert.equal(out.body.pnr, 'SB8M4Q');
});
test('an unknown booking stays 404', async () => {
  const out = await run(handler, { pnr: 'SB0000', api: () => [404, {}] });
  assert.equal(out.status, 404);
});
