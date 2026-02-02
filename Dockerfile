FROM node:20-alpine AS builder

# Install build dependencies for better-sqlite3
RUN apk add --no-cache python3 make g++

# Set working directory
WORKDIR /app

# Copy all files
COPY . .

# Install shared dependencies
WORKDIR /app/shared
RUN npm ci

# Build frontend
WORKDIR /app/client
RUN npm ci
RUN npm run build

# Install backend dependencies and build TypeScript
WORKDIR /app/server
RUN npm ci
RUN npm run build

# Production stage
FROM node:20-alpine

# Install runtime dependencies
RUN apk add --no-cache python3 make g++

WORKDIR /app

# Copy shared module
COPY --from=builder /app/shared /app/shared

# Copy backend dist and node_modules
COPY --from=builder /app/server/dist /app/server/dist
COPY --from=builder /app/server/node_modules /app/server/node_modules
COPY --from=builder /app/server/package.json /app/server/package.json
COPY --from=builder /app/server/drizzle /app/server/drizzle

# Copy built frontend to server's public directory
COPY --from=builder /app/client/dist /app/server/public

# Create data directory for database
RUN mkdir -p /app/data

# Set working directory to server
WORKDIR /app/server

# Expose port
EXPOSE 3001

# Set environment variables
ENV DATABASE_PATH=/app/data/tasks.db
ENV NODE_ENV=production

# Start the server
CMD ["node", "dist/server/src/server.js"]
