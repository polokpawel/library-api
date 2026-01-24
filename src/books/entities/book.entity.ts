import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';

@Entity('books')
export class Book {
  @ApiProperty({ example: 1, description: 'Unique book identifier' })
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty({ example: 'The Great Gatsby', description: 'Book title' })
  @Column()
  title: string;

  @ApiProperty({ example: 'F. Scott Fitzgerald', description: 'Author name' })
  @Column()
  author: string;

  @ApiProperty({ example: '978-0-7432-7356-5', description: 'ISBN-13 code' })
  @Column()
  isbn: string;

  @ApiProperty({ example: 1925, description: 'Publication year' })
  @Column()
  publishedAt: number;
}