// Calls the course mock airline API (it saves nothing itself).
const UP = process.env.MOCK_API_URL || 'https://api-production-ace1b4c4.up.railway.app/v1/airline/';
const upstreamFor = (authorization) => async (path, body) => {
  const r = await fetch(UP + path, { method: body ? 'POST' : 'GET', headers: { Authorization: authorization, 'Content-Type': 'application/json' }, body: body && JSON.stringify(body) });
  return [r.status, await r.json()];
};
module.exports = { upstreamFor };
