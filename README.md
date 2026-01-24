# Library API - CRUD Application

A complete RESTful CRUD (Create, Read, Update, Delete) API for managing a library's book collection, built with NestJS and TypeORM.

## Features

- Complete CRUD operations for books
- Data validation with class-validator
- TypeORM ORM integration with SQLite database
- Swagger/OpenAPI documentation
- Comprehensive error handling
- Dockerized application (Docker & Docker Compose)
- Seed script for test data
- End-to-end tests with 12+ test cases

## Tech Stack

- **Framework**: NestJS 11.0.1
- **ORM**: TypeORM 0.3.28
- **Database**: SQLite
- **Validation**: class-validator, class-transformer
- **Documentation**: Swagger/OpenAPI
- **Testing**: Jest + Supertest
- **Containerization**: Docker & Docker Compose
- **Runtime**: Node.js 22

## Installation

### Prerequisites
- Node.js 22+
- Docker & Docker Compose (optional)
- npm

### Local Setup

```bash
# Clone the repository
cd library-api

# Install dependencies
npm install

# Create .env file
echo "PORT=3000" > .env

# Start the application
npm start

# Or in development mode with watch
npm run start:dev
```

### Docker Setup

```bash
# From project root (d:\pobrane\library-api)
docker-compose up --build

# In a separate terminal, seed the database
docker-compose exec library-api npm run seed

# Stop containers
docker-compose down
```

## API Documentation

Once the application is running, Swagger documentation is available at:

```
http://localhost:3000/api/docs
```

### API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/books` | Get all books |
| GET | `/books/:id` | Get a specific book |
| POST | `/books` | Create a new book |
| PUT | `/books/:id` | Update an existing book |
| DELETE | `/books/:id` | Delete a book |

## Book Model

```typescript
{
  id: number;              // Auto-generated primary key
  title: string;           // Book title (3-100 chars)
  author: string;          // Author name
  isbn: string;            // ISBN-13 (13 chars)
  publishedAt: number;     // Publication year
}
```

### Validation Rules

- **title**: Required, string, 3-100 characters
- **author**: Required, string
- **isbn**: Required, string, exactly 13 characters
- **publishedAt**: Required, integer (year)

## Testing

### Run Tests

```bash
# Unit and integration tests
npm test

# Watch mode
npm test:watch

# Coverage report
npm test:cov

# End-to-end tests
npm run test:e2e
```

### Test Coverage

- **12+ E2E test cases** covering all CRUD operations
- **Input validation tests**
- **Error handling tests** (404, 400 status codes)
- **Complete workflow test** (create → read → update → delete)

## Seeding Database

Add test data to the database:

```bash
# Local
npm run seed

# Docker
docker-compose exec library-api npm run seed
```

This adds 5 classic books:
- The Great Gatsby (1925)
- To Kill a Mockingbird (1960)
- 1984 (1949)
- Pride and Prejudice (1813)
- The Catcher in the Rye (1951)

## Project Structure

```
library-api/
├── src/
│   ├── books/
│   │   ├── dto/
│   │   │   ├── create-book.dto.ts       # DTO for creating books
│   │   │   └── update-book.dto.ts       # DTO for updating books
│   │   ├── entities/
│   │   │   └── book.entity.ts           # TypeORM Book entity
│   │   ├── books.controller.spec.ts     # Controller tests
│   │   ├── books.controller.ts          # Controller with endpoints
│   │   ├── books.module.ts              # Books module
│   │   ├── books.service.spec.ts        # Service tests
│   │   └── books.service.ts             # Business logic
│   ├── app.controller.ts                # App root controller
│   ├── app.module.ts                    # Main app module with DB config
│   ├── app.service.ts                   # App service
│   ├── main.ts                          # Application entry point
│   └── seed.ts                          # Database seeder
├── test/
│   ├── books.e2e-spec.ts               # E2E tests (12+ test cases)
│   └── jest-e2e.json                   # E2E test configuration
├── Dockerfile                           # Docker image configuration
├── docker-compose.yml                   # Docker Compose setup
├── package.json                         # Dependencies & scripts
├── tsconfig.json                        # TypeScript configuration
├── nest-cli.json                        # NestJS CLI configuration
└── README.md                            # This file
```

## Project Layering

The project follows NestJS best practices with clear separation of concerns:

- **Controller Layer** (`books.controller.ts`): Handles HTTP requests/responses
- **Service Layer** (`books.service.ts`): Contains business logic
- **Entity Layer** (`book.entity.ts`): Database model definition
- **DTO Layer** (`create-book.dto.ts`, `update-book.dto.ts`): Data validation & transformation

## Error Handling

The API provides meaningful error responses:

- **400 Bad Request**: Validation errors (invalid data format)
- **404 Not Found**: Resource not found
- **500 Internal Server Error**: Server-side errors

Example error response:
```json
{
  "statusCode": 404,
  "message": "Book not found",
  "error": "Not Found"
}
```

## Build & Deploy

```bash
# Build the project
npm run build

# Start from built files
npm run start:prod

# Build Docker image
docker build -t library-api ./library-api

# Run Docker image
docker run -p 3000:3000 library-api
```

## Project Compliance

**Meets all project requirements:**
- Complete CRUD module with 5 model fields
- Full input validation (class-validator)
- Comprehensive error handling
- Swagger/OpenAPI documentation
- Layered project structure
- 12+ E2E test cases covering all endpoints
- TypeORM ORM integration
- Docker containerization
- Test data seeding

## License

UNLICENSED

## Author

Created as a portfolio project demonstrating NestJS, TypeORM, and backend best practices.
