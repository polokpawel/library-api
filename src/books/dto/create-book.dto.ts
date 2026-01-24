import { IsString, Length, IsInt } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateBookDto {
  @ApiProperty({ example: 'The Great Gatsby', description: 'Book title' })
  @IsString()
  @Length(3, 100)
  title: string;

  @ApiProperty({ example: 'F. Scott Fitzgerald', description: 'Author name' })
  @IsString()
  author: string;

  @ApiProperty({ example: '978-0-7432-7356-5', description: 'ISBN-13 code' })
  @IsString()
  @Length(13, 13)
  isbn: string;

  @ApiProperty({ example: 1925, description: 'Publication year' })
  @IsInt()
  publishedAt: number;
}
