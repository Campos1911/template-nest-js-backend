import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // Remove campos que não estão no DTO (Segurança)
      forbidNonWhitelisted: true, // Erro se enviarem campos extras
      transform: true, // Converte tipos automaticamente (ex: string '1' para number 1)
    }),
  );

  // Configuração do DocumentBuilder
  const config = new DocumentBuilder()
    .setTitle('Ideias API')
    .setDescription('API para gerenciamento de ideias e usuários')
    .setVersion('1.0')
    .addBearerAuth() // 💡 Importante: Adiciona o campo de Token JWT no Swagger
    .build();

  const document = SwaggerModule.createDocument(app, config);

  // Define a rota da documentação (ex: http://localhost:3000/api)
  SwaggerModule.setup('api', app, document);

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
