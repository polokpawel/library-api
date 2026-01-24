import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Book } from './entities/book.entity';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';

@Injectable()
export class BooksService {
  constructor(
    @InjectRepository(Book)
    private booksRepository: Repository<Book>,
  ) {}

  findAll() {
    return this.booksRepository.find();
  }

  async findOne(id: number) {
    const book = await this.booksRepository.findOne({ where: { id } });
    if (!book) throw new NotFoundException('Book not found');
    return book;
  }

  async create(dto: CreateBookDto) {
    const book = this.booksRepository.create(dto);
    return await this.booksRepository.save(book);
  }

  async update(id: number, dto: UpdateBookDto) {
    await this.findOne(id);
    await this.booksRepository.update(id, dto);
    return this.findOne(id);
  }

  async remove(id: number) {
    await this.findOne(id);
    await this.booksRepository.delete(id);
    return { message: 'Book deleted' };
  }
}