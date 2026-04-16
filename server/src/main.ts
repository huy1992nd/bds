import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.setGlobalPrefix('api');
  app.enableCors({ origin: true }); // FE (Next) có thể gọi trực tiếp từ browser nếu cần

  const config = new DocumentBuilder()
    .setTitle('BDS Scraper API')
    .setDescription('API lấy tin bất động sản từ batdongsan.com.vn (scrape, SQLite)')
    .setVersion('1.0')
    .addTag('listings', 'Danh sách tin bất động sản')
    .addTag('scraper', 'Chạy scrape thủ công')
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api-docs', app, document);

  await app.listen(process.env.PORT ?? 3001);
}
bootstrap();
