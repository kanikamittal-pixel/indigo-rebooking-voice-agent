// Runs one tool with a fake airline API and no database.
const run = async (handler, { pnr = 'SB8M4Q', query = { pnr }, payload = {}, state = { passengers: {}, taken: {} }, api }) => {
  const out = { status: 200, calls: [] };
  const res = { status(c) { out.status = c; return res; }, json(b) { out.body = b; return out; } };
  const upstream = async (path, body) => { out.calls.push(path); return api(path, body); };
  await handler({ res, query, payload, pnr, callId: null, state, upstream, save: async () => {} });
  return out;
};
module.exports = { run };
