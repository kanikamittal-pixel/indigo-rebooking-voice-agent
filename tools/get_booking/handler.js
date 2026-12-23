// get_booking: verify PNR + last name, and report an earlier rebooking or refund.
const { done } = require('../../lib/format');

// Speech-to-text hears M as N and "eight" as "a". The last name must still match.
const corrections = (pnr) => {
  const eight = pnr.replace(/^(SB)A/, '$18');
  return [...new Set([eight, eight.replace(/M/g, 'N'), eight.replace(/N/g, 'M')])].filter((t) => t !== pnr);
};

module.exports = async ({ res, query, pnr, state, upstream }) => {
  let rec = state.passengers[pnr];
  let [code, data] = await upstream(`bookings?${new URLSearchParams(query)}`);
  if (code === 404) {
    for (const t of corrections(pnr)) {
      const r = await upstream(`bookings?${new URLSearchParams({ ...query, pnr: t })}`);
      if (r[0] === 200) { [code, data] = r; rec = state.passengers[t]; break; }
    }
  }
  if (code !== 200) return res.status(code).json(data);
  if (rec) {
    data.status = rec.action === 'rebook' ? 'rebooked' : 'refunded';
    data.resolution = rec;
    data.message = `Thank you, ${data.passenger_name.split(' ')[0]}. You were ${done(rec)}.`;
  }
  return res.json(data);
};
