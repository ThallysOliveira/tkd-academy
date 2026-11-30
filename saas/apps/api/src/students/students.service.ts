import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { AcademyRole, Prisma } from '@prisma/client';
import { Principal } from '../auth/oidc';
import { PrismaService } from '../prisma.service';

const staffRoles = [AcademyRole.OWNER, AcademyRole.INSTRUCTOR];

@Injectable()
export class StudentsService {
  constructor(private readonly prisma: PrismaService) {}

  private async requireStaff(db: Prisma.TransactionClient, principal: Principal, academyId: string) {
    const membership = await db.membership.findFirst({
      where: { academyId, identity: principal, role: { in: staffRoles } },
      select: { role: true },
    });
    if (!membership) throw new NotFoundException('Academia não encontrada');
  }

  list(principal: Principal, academyId: string, offset: number) {
    if (!Number.isSafeInteger(offset) || offset < 0 || offset > 2147483647) {
      throw new BadRequestException('Deslocamento inválido');
    }
    return this.prisma.$transaction(async db => {
      await this.requireStaff(db, principal, academyId);
      return db.student.findMany({
        where: { academyId },
        orderBy: [{ name: 'asc' }, { id: 'asc' }],
        skip: offset,
        take: 50,
      });
    }, { isolationLevel: Prisma.TransactionIsolationLevel.RepeatableRead });
  }

  create(principal: Principal, academyId: string, input: unknown) {
    if (!input || typeof input !== 'object' || !('name' in input) || typeof input.name !== 'string' ||
      Object.keys(input).some(key => key !== 'name')) {
      throw new BadRequestException('Informe somente o nome do aluno');
    }

    const name = input.name.trim();
    if (!name || [...name].length > 120 || /[\u0000-\u001f\u007f]/u.test(name)) {
      throw new BadRequestException('O nome deve ter de 1 a 120 caracteres, sem caracteres de controle');
    }

    return this.prisma.$transaction(async db => {
      await this.requireStaff(db, principal, academyId);
      return db.student.create({ data: { name, academyId } });
    }, { isolationLevel: Prisma.TransactionIsolationLevel.RepeatableRead });
  }
}
