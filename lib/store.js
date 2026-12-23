// Saved bookings: who rebooked or refunded what, and how many seats are taken.
const { get, put } = require('@vercel/blob');
const EMPTY = { passengers: {}, taken: {} };
const load = async () => {
  const b = await get('state.json', { access: 'private', useCache: false });
  return b ? JSON.parse(await new Response(b.stream).text()) : structuredClone(EMPTY);
};
const save = (s) => put('state.json', JSON.stringify(s), { access: 'private', allowOverwrite: true, addRandomSuffix: false, contentType: 'application/json' });
module.exports = { load, save, EMPTY };
