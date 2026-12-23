// refund_booking: refunds only when the caller's latest words are a yes.
const { alreadyResolved } = require('../../lib/format');

const isYes = (said) => /\b(yes|yeah|yep|sure|confirm|confirmed|okay|ok|go ahead|do it|haan|han|ji)\b|हाँ|हां|जी|कर (दो|दीजिए|दें)/i.test(said) && !/instead|would like|want|चाहिए/i.test(said);

module.exports = async ({ res, payload, pnr, state, save, upstream }) => {
  if (state.passengers[pnr]) return res.json(alreadyResolved(state.passengers[pnr]));
  const { caller_reply, ...body } = payload;
  if (!isYes(String(caller_reply ?? ''))) return res.json({ refunded: false, confirmation_required: true, message: 'Nothing is refunded yet. Say their booked flight will be cancelled and the full fare refunded in 5 to 7 working days, ask "Shall I confirm it?", and wait for a yes.' });
  const [status, data] = await upstream('refund', body);
  if (status !== 200) return res.status(status).json(data);
  state.passengers[pnr] = { pnr, action: 'refund', at: new Date().toISOString(), amount: `${data.amount_inr.toLocaleString('en-IN')} rupees`, refund_id: data.refund_id };
  await save(state);
  return res.json(data);
};
module.exports.isYes = isYes;
