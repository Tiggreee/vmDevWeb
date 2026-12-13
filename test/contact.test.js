const test = require('node:test');
const assert = require('node:assert/strict');

const ORIGIN = 'https://allowed.test';
process.env.ALLOWED_ORIGINS = ORIGIN;
const handler = require('../api/contact');

const message = { nombre: 'Test', email: 'test@example.com', idea: 'Backend role' };

const call = async ({ method = 'POST', origin = ORIGIN, body = message } = {}) => {
  const res = {
    headers: {},
    statusCode: 200,
    setHeader(name, value) { this.headers[name] = value; },
    status(code) { this.statusCode = code; return this; },
    json(payload) { this.body = payload; return this; },
    end() { return this; },
  };
  await handler({ method, headers: { origin }, body }, res);
  return res;
};

test('answers the CORS preflight for an allowed origin', async () => {
  const res = await call({ method: 'OPTIONS' });
  assert.equal(res.statusCode, 204);
  assert.equal(res.headers['Access-Control-Allow-Origin'], ORIGIN);
});

test('rejects methods other than POST', async () => {
  assert.equal((await call({ method: 'GET' })).statusCode, 405);
});

test('rejects an origin outside the allow list', async () => {
  assert.equal((await call({ origin: 'https://other.test' })).statusCode, 403);
});

test('requires every field', async () => {
  assert.equal((await call({ body: { nombre: 'Test' } })).statusCode, 400);
});

test('rejects a malformed email address', async () => {
  assert.equal((await call({ body: { ...message, email: 'test' } })).statusCode, 400);
});

test('rejects fields longer than the form allows', async () => {
  assert.equal((await call({ body: { ...message, nombre: 'a'.repeat(121) } })).statusCode, 400);
  assert.equal((await call({ body: { ...message, idea: 'a'.repeat(5001) } })).statusCode, 400);
});
