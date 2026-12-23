// get_alternative_flights: the mock options, minus seats already taken.
const { day, time } = require('../../lib/format');

module.exports = async ({ res, query, state, upstream }) => {
  const [code, data] = await upstream(`alternatives?${new URLSearchParams(query)}`);
  if (code !== 200) return res.status(code).json(data);
  let changed = false;
  for (const o of data.options) {
    const used = state.taken[`${o.flight}|${o.date}`] || 0;
    if (used) { o.seats_left = Math.max(0, o.seats_left - used); changed = true; }
  }
  if (changed) {
    const free = data.options.filter((o) => o.seats_left > 0);
    data.message = free.length ? `I have ${free.length} option(s) with free seats. ` + free.map((o) => `Option ${o.option_id.slice(-1)}, ${o.flight} on ${day(o.date)} at ${time(o.departure)}`).join('; ') + '.' : 'There are no free seats on the other flights.';
  }
  return res.json(data);
};
