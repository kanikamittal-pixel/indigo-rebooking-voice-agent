// rebook_flight: one rebooking per booking, never onto a full flight, next free seat.
const { day, time, alreadyResolved } = require('../../lib/format');

// Same flight booked again: next seat along (14C, 14D, 14E, 14F, 15A ...).
const seatAfter = (seat, n) => { const i = 'ABCDEF'.indexOf(seat.slice(-1)) + n; return `${parseInt(seat, 10) + Math.floor(i / 6)}${'ABCDEF'[i % 6]}`; };

module.exports = async ({ res, payload, pnr, callId, state, save, upstream }) => {
  if (state.passengers[pnr]) return res.json(alreadyResolved(state.passengers[pnr]));
  const [altCode, alt] = await upstream(`alternatives?pnr=${pnr}`);
  if (altCode === 200) {
    const o = alt.options.find((x) => x.option_id === payload.option_id);
    if (o && o.seats_left > 0 && (state.taken[`${o.flight}|${o.date}`] || 0) >= o.seats_left) return res.status(409).json({ error: 'OPTION_FULL', message: 'That flight is now full.' });
  }
  const [status, data] = await upstream('rebook', payload);
  if (status !== 200) return res.status(status).json(data);
  const key = `${data.new_flight}|${data.date}`;
  const n = state.taken[key] || 0;
  state.taken[key] = n + 1;
  if (n) { data.seat = seatAfter(data.seat, n); data.message = `Done. You are now on ${data.new_flight} on ${day(data.date)} at ${time(data.departure)}, seat ${data.seat}. Your booking reference stays the same.`; }
  state.passengers[pnr] = { pnr, action: 'rebook', at: new Date().toISOString(), flight: data.new_flight, date: data.date, departure: data.departure, seat: data.seat, option: payload.option_id, call: callId };
  await save(state);
  return res.json(data);
};
module.exports.seatAfter = seatAfter;
