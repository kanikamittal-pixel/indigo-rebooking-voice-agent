// How dates, times and an earlier decision are said out loud.
const day = (d) => new Date(d + 'T00:00:00Z').toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' });
const time = (t) => { const [h, m] = t.split(':').map(Number); return `${h % 12 || 12}:${String(m).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`; };
const done = (r) => r.action === 'rebook'
  ? `already moved to ${r.flight} on ${day(r.date)} at ${time(r.departure)}, seat ${r.seat}`
  : `already refunded ${r.amount}, refund number ${r.refund_id}`;
const alreadyResolved = (rec) => ({ already_resolved: true, resolution: rec, message: `You were ${done(rec)}. No new change was made.` });
module.exports = { day, time, done, alreadyResolved };
