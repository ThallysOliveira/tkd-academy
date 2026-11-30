import 'reflect-metadata';
import { Controller, Get, Module } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import helmet from 'helmet';
@Controller('health') class HealthController { @Get() check(){return {status:'ok'};} }
@Module({controllers:[HealthController]}) class AppModule {}
async function bootstrap(){const app=await NestFactory.create(AppModule);app.use(helmet());app.setGlobalPrefix('v1');if(process.env.NODE_ENV!=='production'){SwaggerModule.setup('docs',app,SwaggerModule.createDocument(app,new DocumentBuilder().setTitle('TKD Academy').setVersion('1').build()));}await app.listen(Number(process.env.PORT||3001),'0.0.0.0');}void bootstrap();