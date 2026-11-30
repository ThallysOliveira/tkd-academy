import {
  Body, Controller, DefaultValuePipe, Get, Param, ParseIntPipe, ParseUUIDPipe, Post, Query, Req, UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiBody, ApiTags } from '@nestjs/swagger';
import { AuthenticatedRequest, OidcGuard } from '../auth/oidc.guard';
import { StudentsService } from './students.service';

@ApiTags('Alunos')
@ApiBearerAuth()
@UseGuards(OidcGuard)
@Controller('academies/:academyId/students')
export class StudentsController {
  constructor(private readonly students: StudentsService) {}

  @Get()
  list(
    @Req() request: AuthenticatedRequest,
    @Param('academyId', ParseUUIDPipe) academyId: string,
    @Query('offset', new DefaultValuePipe(0), ParseIntPipe) offset: number,
  ) {
    return this.students.list(request.principal, academyId, offset);
  }

  @Post()
  @ApiBody({ schema: {
    type: 'object', required: ['name'], additionalProperties: false,
    properties: { name: { type: 'string', minLength: 1, maxLength: 120 } },
  } })
  create(
    @Req() request: AuthenticatedRequest,
    @Param('academyId', ParseUUIDPipe) academyId: string,
    @Body() input: unknown,
  ) {
    return this.students.create(request.principal, academyId, input);
  }
}
