# Use Node.js 22 to match local development environment and exceed Next.js requirements (>=20.9.0)
FROM node:22-alpine

WORKDIR /app

# Copy package files first for better caching
COPY package*.json .

# Install dependencies with legacy peer deps to resolve conflicts
RUN npm ci --legacy-peer-deps

# Copy source code
COPY . .

# Create non-root user
RUN addgroup -g 1001 -S nodejs
RUN adduser -S nextjs -u 1001
USER nextjs

# Expose port
EXPOSE 3000

# Start the development server
CMD ["npm", "run", "dev"]
