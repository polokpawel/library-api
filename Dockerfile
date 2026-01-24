# Build stage
FROM node:22-alpine AS builder

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install all dependencies (including dev)
RUN npm ci

# Copy source code
COPY . .

# Build the application
RUN npm run build

# Production stage
FROM node:22-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install all dependencies (needed for seed command with ts-node)
RUN npm ci

# Copy built application from builder
COPY --from=builder /app/dist ./dist

# Copy source code and config files
COPY src ./src
COPY tsconfig*.json ./
COPY nest-cli.json ./

# Expose the port
EXPOSE 3000

# Start the application
CMD ["npm", "run", "start:prod"]
