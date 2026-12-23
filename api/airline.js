// Router only: checks the key, loads saved bookings, hands the request to one tool.
// A bug in one tool is in tools/<tool name>/handler.js.
const { load, save, EMPTY } = require('../lib/store');
const { upstreamFor } = require('../lib/upstream');

const ROUTES = {
  'GET bookings': () => require('../tools/get_booking/handler'),
  'GET alternatives': () => require('../tools/get_alternative_flights/handler'),
  'POST rebook': () => require('../tools/rebook_flight/handler'),
  'POST refund': () => require('../tools/refund_booking/handler'),
  'POST handoff': () => require('../tools/transfer_to_human/handler'),
};

module.exports = async (req, res) => {
  const { op, ...query } = req.query;
  if (op === 'reset' || op === 'records' || op === 'slow') {
    if (req.headers.authorization !== `Bearer ${process.env.ADMIN_KEY}`) return res.status(401).json({ error: 'UNAUTHORIZED' });
    if (op === 'reset' && req.method === 'POST') { await save(EMPTY); return res.json({ reset: true }); }
    // Test 14: make the next flight search slow, once. Reset clears it.
    if (op === 'slow' && req.method === 'POST') {
      const s = await load();
      s.slow = Math.min(Number(query.seconds) || 8, 9);
      await save(s);
      return res.json({ slow_next_search_seconds: s.slow });
    }
    return res.json(await load());
  }
  if (req.headers.authorization !== `Bearer ${process.env.MOCK_KEY}`) return res.status(401).json({ error: 'UNAUTHORIZED' });
  const route = ROUTES[`${req.method} ${op}`];
  if (!route) return res.status(404).json({ error: 'NOT_FOUND' });
  const pnr = String(query.pnr || req.body?.pnr || '').toUpperCase();
  // call_id is only recorded, never sent upstream.
  const { call_id, ...payload } = req.body || {};
  const callId = call_id && !String(call_id).includes('%') ? String(call_id) : null;
  const state = await load();
  if (op === 'alternatives' && state.slow) {
    const seconds = state.slow;
    delete state.slow;
    await save(state);
    await new Promise((r) => setTimeout(r, seconds * 1000));
  }
  return route()({ res, query, payload, pnr, callId, state, save, upstream: upstreamFor(req.headers.authorization) });
};
