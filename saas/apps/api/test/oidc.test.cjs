const assert = require('node:assert/strict');
const { createServer } = require('node:http');
const { once } = require('node:events');
const { test } = require('node:test');
const { exportJWK, generateKeyPair, SignJWT } = require('jose');
const { OidcVerifier } = require('../dist/auth/oidc');

test('verifies Keycloak token signature, audience, issuer, expiration and type', async t => {
  const { publicKey, privateKey } = await generateKeyPair('RS256');
  const jwk = { ...await exportJWK(publicKey), kid: 'test', alg: 'RS256' };
  const server = createServer((_, response) => {
    response.setHeader('Content-Type', 'application/json');
    response.end(JSON.stringify({ keys: [jwk] }));
  }).listen(0, '127.0.0.1');
  t.after(() => new Promise(resolve => server.close(resolve)));
  await once(server, 'listening');
  const issuer = `http://127.0.0.1:${server.address().port}/realms/tkd`;
  process.env.OIDC_ISSUER = issuer;
  process.env.OIDC_AUDIENCE = 'tkd-api';
  process.env.OIDC_JWKS_URL = issuer + '/protocol/openid-connect/certs';

  const verifier = new OidcVerifier();
  function token(overrides = {}, key = privateKey) {
    return new SignJWT({
      iss: issuer, aud: 'tkd-api', sub: 'instructor-a', typ: 'Bearer',
      exp: Math.floor(Date.now() / 1000) + 60, ...overrides,
    }).setProtectedHeader({ alg: 'RS256', kid: 'test' }).sign(key);
  }

  assert.deepEqual(await verifier.verify(await token()), { issuer, subject: 'instructor-a' });
  for (const changes of [{ aud: 'another-api' }, { iss: issuer + '-other' }, { exp: 1 }, { typ: 'ID' }]) {
    await assert.rejects(verifier.verify(await token(changes)));
  }
  const other = await generateKeyPair('RS256');
  await assert.rejects(verifier.verify(await token({}, other.privateKey)));
});
