import { Controller, Get, Param, ParseUUIDPipe, Req, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { AuthenticatedRequest, OidcGuard } from '../auth/oidc.guard';
import { AcademiesService } from './academies.service';

@ApiTags('Academias')
@ApiBearerAuth()
@UseGuards(OidcGuard)
@Controller('academies')
export class AcademiesController {
  constructor(private readonly academies: AcademiesService) {}

  @Get()
  list(@Req() request: AuthenticatedRequest) {
    return this.academies.list(request.principal);
  }

  @Get(':academyId')
  get(@Req() request: AuthenticatedRequest, @Param('academyId', ParseUUIDPipe) academyId: string) {
    return this.academies.get(request.principal, academyId);
  }
}
