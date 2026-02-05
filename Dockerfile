FROM node:20-alpine AS builder

WORKDIR /app

# Install dependencies
COPY package*.json ./
RUN npm install

# Build frontend
COPY . .
RUN npm run build

# Production image
FROM node:20-alpine

WORKDIR /app

# Copy built assets and server code
COPY --from=builder /app/package*.json ./
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/server ./server
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/ecosystem.config.cjs .

# Install PM2 globally
RUN npm install -g pm2

# Expose port
EXPOSE 3001

# Start command
CMD ["pm2-runtime", "ecosystem.config.cjs"]
