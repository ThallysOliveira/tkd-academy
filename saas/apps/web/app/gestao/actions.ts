'use server';

import { createHash, randomBytes } from 'node:crypto';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { config, options } from './access';

export async function login() {
  const settings = config();
  if (!settings) redirect('/gestao?erro=config');
  const state = randomBytes(32).toString('base64url');
  const verifier = randomBytes(48).toString('base64url');
  const jar = await cookies();
  jar.set('tkd_flow', state + '.' + verifier, { ...options, maxAge: 600 });
  const url = new URL(settings.endpoint + '/auth');
  url.search = new URLSearchParams({
    client_id: settings.client, redirect_uri: settings.callback, response_type: 'code',
    scope: 'openid', state, code_challenge_method: 'S256',
    code_challenge: createHash('sha256').update(verifier).digest('base64url'),
  }).toString();
  redirect(url.href);
}

export async function logout() {
  const jar = await cookies();
  for (const key of ['tkd_access', 'tkd_flow']) jar.set(key, '', { ...options, maxAge: 0 });
  redirect('/gestao');
}
