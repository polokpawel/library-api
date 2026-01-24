import request from 'supertest';
import { Test } from '@nestjs/testing';
import { AppModule } from './../src/app.module';

describe('Books API', () => {
  let app;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleRef.createNestApplication();
    await app.init();
  });

  it('POST /books', () => {
    return request(app.getHttpServer())
      .post('/books')
      .send({
        title: 'Test Book',
        author: 'Author',
        isbn: '1234567890123',
        publishedAt: 2024,
      })
      .expect(201);
  });

  it('GET /books', () => {
    return request(app.getHttpServer()).get('/books').expect(200);
  });
});
