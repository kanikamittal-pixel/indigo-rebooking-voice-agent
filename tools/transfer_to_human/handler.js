// transfer_to_human: records that a person has to follow up. No live call transfer happens.
module.exports = async ({ res, payload, pnr, callId, state, save }) => {
  const entry = { pnr: /^[A-Z0-9]{6}$/.test(pnr) ? pnr : null, reason: String(payload.reason || 'not given').slice(0, 200), call: callId, at: new Date().toISOString() };
  state.handoffs = [...(state.handoffs || []), entry];
  await save(state);
  return res.json({ logged: true, message: 'The handoff is recorded. Tell the caller you are transferring them to a human agent, then say goodbye.' });
};
