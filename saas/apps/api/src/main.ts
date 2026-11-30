import 'reflect-metadata';
import { Controller, Get, Module } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import helmet from 'helmet';
import { AcademiesController } from './academies/academies.controller';
import { AcademiesService } from './academies/academies.service';
import { OidcGuard } from './auth/oidc.guard';
import { OidcVerifier } from './auth/oidc';
import { PrismaService } from './prisma.service';
import { StudentsController } from './students/students.controller';
import { StudentsService } from './students/students.service';

@Controller('health')
class HealthController {
  @Get()
  check() {
    return { status: 'ok' };
  }
}

@Module({
  controllers: [HealthController, AcademiesController, StudentsController],
  providers: [AcademiesService, OidcGuard, OidcVerifier, PrismaService, StudentsService],
})
class AppModule {}

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableShutdownHooks();
  app.use(helmet());
  app.setGlobalPrefix('v1');
  if (process.env.NODE_ENV !== 'production') {
    const config = new DocumentBuilder().setTitle('TKD Academy').setVersion('1').addBearerAuth().build();
    SwaggerModule.setup('docs', app, SwaggerModule.createDocument(app, config));
  }
  await app.listen(Number(process.env.PORT || 3001), '0.0.0.0');
}

void bootstrap();
