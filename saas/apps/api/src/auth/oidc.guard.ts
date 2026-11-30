import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { OidcVerifier, Principal } from './oidc';

export interface AuthenticatedRequest {
  headers: { authorization?: string };
  principal: Principal;
}

@Injectable()
export class OidcGuard implements CanActivate {
  constructor(private readonly verifier: OidcVerifier) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<AuthenticatedRequest>();
    const token = /^Bearer ([^\s,]+)$/i.exec(request.headers.authorization ?? '')?.[1];
    if (!token) throw new UnauthorizedException();
    try {
      request.principal = await this.verifier.verify(token);
      return true;
    } catch {
      throw new UnauthorizedException();
    }
  }
}
