import { Injectable, NotFoundException } from '@nestjs/common';
import { Principal } from '../auth/oidc';
import { PrismaService } from '../prisma.service';

@Injectable()
export class AcademiesService {
  constructor(private readonly prisma: PrismaService) {}

  async list(principal: Principal) {
    return this.prisma.membership.findMany({
      where: { identity: principal },
      select: { role: true, academy: { select: { id: true, name: true } } },
      orderBy: [{ academy: { name: 'asc' } }, { academyId: 'asc' }],
    });
  }

  async get(principal: Principal, academyId: string) {
    const membership = await this.prisma.membership.findFirst({
      where: { academyId, identity: principal },
      select: { role: true, academy: { select: { id: true, name: true } } },
    });
    if (!membership) throw new NotFoundException('Academia não encontrada');
    return membership;
  }
}
