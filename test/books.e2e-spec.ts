import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from './../app.module';

describe('Books CRUD API (e2e)', () => {
  let app: INestApplication;
  let bookId: number;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  describe('POST /books - Create Book', () => {
    it('should create a new book', () => {
      const createBookDto = {
        title: 'Test Book',
        author: 'Test Author',
        isbn: '1234567890123',
        publishedAt: 2024,
      };

      return request(app.getHttpServer())
        .post('/books')
        .send(createBookDto)
        .expect(201)
        .expect((res) => {
          expect(res.body).toHaveProperty('id');
          expect(res.body.title).toBe(createBookDto.title);
          expect(res.body.author).toBe(createBookDto.author);
          bookId = res.body.id;
        });
    });

    it('should fail with invalid title length', () => {
      const invalidDto = {
        title: 'ab', // Too short
        author: 'Author',
        isbn: '1234567890123',
        publishedAt: 2024,
      };

      return request(app.getHttpServer())
        .post('/books')
        .send(invalidDto)
        .expect(400);
    });

    it('should fail with invalid ISBN length', () => {
      const invalidDto = {
        title: 'Valid Title',
        author: 'Author',
        isbn: '123', // Too short
        publishedAt: 2024,
      };

      return request(app.getHttpServer())
        .post('/books')
        .send(invalidDto)
        .expect(400);
    });
  });

  describe('GET /books - Read All Books', () => {
    it('should return a list of books', () => {
      return request(app.getHttpServer())
        .get('/books')
        .expect(200)
        .expect((res) => {
          expect(Array.isArray(res.body)).toBe(true);
          expect(res.body.length).toBeGreaterThanOrEqual(1);
        });
    });
  });

  describe('GET /books/:id - Read Single Book', () => {
    it('should return a single book by id', () => {
      return request(app.getHttpServer())
        .get(`/books/${bookId}`)
        .expect(200)
        .expect((res) => {
          expect(res.body.id).toBe(bookId);
          expect(res.body).toHaveProperty('title');
          expect(res.body).toHaveProperty('author');
        });
    });

    it('should return 404 for non-existent book', () => {
      return request(app.getHttpServer())
        .get('/books/99999')
        .expect(404);
    });
  });

  describe('PUT /books/:id - Update Book', () => {
    it('should update an existing book', () => {
      const updateBookDto = {
        title: 'Updated Test Book',
        author: 'Updated Author',
        isbn: '9876543210123',
        publishedAt: 2025,
      };

      return request(app.getHttpServer())
        .put(`/books/${bookId}`)
        .send(updateBookDto)
        .expect(200)
        .expect((res) => {
          expect(res.body.title).toBe(updateBookDto.title);
          expect(res.body.author).toBe(updateBookDto.author);
        });
    });

    it('should return 404 when updating non-existent book', () => {
      const updateDto = {
        title: 'Updated',
        author: 'Author',
        isbn: '1234567890123',
        publishedAt: 2024,
      };

      return request(app.getHttpServer())
        .put('/books/99999')
        .send(updateDto)
        .expect(404);
    });
  });

  describe('DELETE /books/:id - Delete Book', () => {
    it('should delete an existing book', () => {
      return request(app.getHttpServer())
        .delete(`/books/${bookId}`)
        .expect(200);
    });

    it('should return 404 when deleting non-existent book', () => {
      return request(app.getHttpServer())
        .delete('/books/99999')
        .expect(404);
    });

    it('should confirm book is deleted', () => {
      return request(app.getHttpServer())
        .get(`/books/${bookId}`)
        .expect(404);
    });
  });
});
