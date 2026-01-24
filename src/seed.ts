import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { BooksService } from './books/books.service';

async function seedDatabase() {
  const app = await NestFactory.create(AppModule);
  const booksService = app.get(BooksService);

  const testBooks = [
    {
      title: 'The Great Gatsby',
      author: 'F. Scott Fitzgerald',
      isbn: '978-0-7432-7356-5',
      publishedAt: 1925,
    },
    {
      title: 'To Kill a Mockingbird',
      author: 'Harper Lee',
      isbn: '978-0-06-112008-4',
      publishedAt: 1960,
    },
    {
      title: '1984',
      author: 'George Orwell',
      isbn: '978-0-451-52493-2',
      publishedAt: 1949,
    },
    {
      title: 'Pride and Prejudice',
      author: 'Jane Austen',
      isbn: '978-0-14-143951-8',
      publishedAt: 1813,
    },
    {
      title: 'The Catcher in the Rye',
      author: 'J.D. Salinger',
      isbn: '978-0-316-76948-0',
      publishedAt: 1951,
    },
  ];

  try {
    console.log('Starting database seeding...');
    for (const bookData of testBooks) {
      await booksService.create(bookData);
      console.log(`✓ Created: ${bookData.title}`);
    }
    console.log('Database seeding completed!');
  } catch (error) {
    console.error('Error seeding database:', error);
  } finally {
    await app.close();
  }
}

seedDatabase();
