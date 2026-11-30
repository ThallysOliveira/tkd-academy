import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { config, options } from '../access';

export async function GET(request: Request) {
  const settings = config();
  const jar = await cookies();
  const flow = jar.get('tkd_flow')?.value.split('.');
  jar.set('tkd_flow', '', { ...options, maxAge: 0 });
  const query = new URL(request.url).searchParams;
  const code = query.get('code');
  if (!settings || !flow?.[1] || flow[0] !== query.get('state') || !code) redirect('/gestao?erro=login');
  try {
    const response = await fetch(settings.endpoint + '/token', {
      method: 'POST', cache: 'no-store', redirect: 'error', signal: AbortSignal.timeout(10000),
      body: new URLSearchParams({ grant_type: 'authorization_code', code,
        code_verifier: flow[1], client_id: settings.client, redirect_uri: settings.callback }),
    });
    if (!response.ok) throw new Error();
    const token = await response.json();
    if (typeof token.access_token !== 'string' || !token.access_token || token.access_token.length > 3800 ||
        !Number.isInteger(token.expires_in) || token.expires_in <= 0) throw new Error();
    jar.set('tkd_access', token.access_token, { ...options, maxAge: token.expires_in });
  } catch {
    redirect('/gestao?erro=login');
  }
  redirect('/gestao');
}
