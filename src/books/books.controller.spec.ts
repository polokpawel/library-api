import { Test, TestingModule } from '@nestjs/testing';
import { BooksController } from './books.controller';
import { BooksService } from './books.service';

describe('BooksController', () => {
  let controller: BooksController;
  let service: BooksService;

  const mockBooksService = {
    findAll: jest.fn(),
    findOne: jest.fn(),
    create: jest.fn(),
    update: jest.fn(),
    remove: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [BooksController],
      providers: [
        {
          provide: BooksService,
          useValue: mockBooksService,
        },
      ],
    }).compile();

    controller = module.get<BooksController>(BooksController);
    service = module.get<BooksService>(BooksService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of books', () => {
      const mockBooks = [
        { id: 1, title: 'Test Book', author: 'Test Author', isbn: '1234567890123', publishedAt: 2024 },
      ];
      mockBooksService.findAll.mockReturnValue(mockBooks);

      const result = controller.findAll();

      expect(result).toEqual(mockBooks);
      expect(service.findAll).toHaveBeenCalled();
    });
  });

  describe('findOne', () => {
    it('should return a single book', () => {
      const mockBook = {
        id: 1,
        title: 'Test Book',
        author: 'Test Author',
        isbn: '1234567890123',
        publishedAt: 2024,
      };
      mockBooksService.findOne.mockReturnValue(mockBook);

      const result = controller.findOne('1');

      expect(result).toEqual(mockBook);
      expect(service.findOne).toHaveBeenCalledWith(1);
    });
  });

  describe('create', () => {
    it('should create and return a book', () => {
      const createBookDto = {
        title: 'New Book',
        author: 'New Author',
        isbn: '9876543210123',
        publishedAt: 2025,
      };
      const mockBook = { id: 1, ...createBookDto };
      mockBooksService.create.mockReturnValue(mockBook);

      const result = controller.create(createBookDto);

      expect(result).toEqual(mockBook);
      expect(service.create).toHaveBeenCalledWith(createBookDto);
    });
  });

  describe('update', () => {
    it('should update and return the updated book', () => {
      const updateBookDto = {
        title: 'Updated Book',
        author: 'Updated Author',
        isbn: '1111111111111',
        publishedAt: 2026,
      };
      const mockBook = { id: 1, ...updateBookDto };
      mockBooksService.update.mockReturnValue(mockBook);

      const result = controller.update('1', updateBookDto);

      expect(result).toEqual(mockBook);
      expect(service.update).toHaveBeenCalledWith(1, updateBookDto);
    });
  });

  describe('remove', () => {
    it('should delete a book', () => {
      const mockResponse = { message: 'Book deleted' };
      mockBooksService.remove.mockReturnValue(mockResponse);

      const result = controller.remove('1');

      expect(result).toEqual(mockResponse);
      expect(service.remove).toHaveBeenCalledWith(1);
    });
  });
});
