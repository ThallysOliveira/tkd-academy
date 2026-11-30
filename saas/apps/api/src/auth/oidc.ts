import { Injectable } from '@nestjs/common';
import { createRemoteJWKSet, jwtVerify } from 'jose';

export interface Principal {
  issuer: string;
  subject: string;
}

function required(name: string): string {
  const value = process.env[name]?.trim();
  if (!value) throw new Error(`${name} must be configured`);
  return value;
}

function oidcUrl(name: string): URL {
  const url = new URL(required(name));
  if (url.protocol !== 'https:' && !(process.env.NODE_ENV !== 'production' &&
    url.protocol === 'http:' && ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname))) {
    throw new Error(`${name} must use HTTPS outside local development`);
  }
  return url;
}

@Injectable()
export class OidcVerifier {
  private readonly issuer = oidcUrl('OIDC_ISSUER').href.replace(/\/$/, '');
  private readonly audience = required('OIDC_AUDIENCE');
  private readonly keys = createRemoteJWKSet(oidcUrl('OIDC_JWKS_URL'));

  async verify(token: string): Promise<Principal> {
    const { payload } = await jwtVerify(token, this.keys, {
      issuer: this.issuer,
      audience: this.audience,
      algorithms: ['RS256'],
      requiredClaims: ['sub', 'exp'],
      clockTolerance: 5,
    });
    if (payload.typ !== 'Bearer' || !payload.sub?.trim()) {
      throw new Error('Expected a Keycloak access token with a subject');
    }
    return { issuer: this.issuer, subject: payload.sub };
  }
}
