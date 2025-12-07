import { NestFactory } from '@nestjs/core';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    cors: true,
  });

  // Global validation pipe
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  // API prefix
  app.setGlobalPrefix('api/v1');

  // Swagger API documentation
  const config = new DocumentBuilder()
    .setTitle('Neuro-Transit API')
    .setDescription('AI-Powered Smart Transportation Ecosystem API')
    .setVersion('1.0')
    .addBearerAuth(
      {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        name: 'JWT',
        description: 'Enter JWT token',
        in: 'header',
      },
      'JWT-auth',
    )
    .addTag('Authentication', 'User authentication and authorization')
    .addTag('Users', 'User management')
    .addTag('Wallet', 'Wallet and financial transactions')
    .addTag('Trips', 'Trip management and tracking')
    .addTag('Violations', 'Traffic violations and e-challans')
    .addTag('Infrastructure', 'Infrastructure monitoring')
    .addTag('Gamification', 'Eco-points and rewards')
    .addTag('Fleet', 'Fleet management')
    .addTag('Emergency', 'SOS and emergency services')
    .addTag('Simulation', 'Development simulation')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document);

  const port = process.env.PORT || 3001;
  await app.listen(port);

  console.log(`
  ╔═══════════════════════════════════════════════════════╗
  ║                                                       ║
  ║   🚗  NEURO-TRANSIT API SERVER                       ║
  ║   AI-Powered Smart Transportation Ecosystem          ║
  ║                                                       ║
  ║   Server running on: http://localhost:${port}         ║
  ║   API Documentation: http://localhost:${port}/api/docs ║
  ║                                                       ║
  ╚═══════════════════════════════════════════════════════╝
  `);
}

bootstrap();
