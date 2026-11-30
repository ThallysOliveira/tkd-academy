export function config() {
  const { OIDC_ISSUER, OIDC_WEB_CLIENT_ID, APP_URL, API_URL } = process.env;
  if (!OIDC_ISSUER || !OIDC_WEB_CLIENT_ID || !APP_URL || !API_URL) return null;
  return {
    endpoint: OIDC_ISSUER.replace(/\/$/, '') + '/protocol/openid-connect',
    client: OIDC_WEB_CLIENT_ID,
    callback: new URL('/gestao/retorno', APP_URL).href,
    api: API_URL.replace(/\/$/, ''),
  };
}

export const options = {
  httpOnly: true, secure: process.env.NODE_ENV === 'production',
  sameSite: 'lax' as const, path: '/gestao',
};
