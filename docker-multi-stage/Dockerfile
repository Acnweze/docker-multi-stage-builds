# Stage 1: Builder
FROM node:22 AS builder

WORKDIR /app

COPY package*.json ./
COPY app.js .

# Stage 2: Production
FROM node:22-alpine AS production

WORKDIR /app

COPY --from=builder /app/package.json ./
COPY --from=builder /app/app.js ./

EXPOSE 3000

CMD ["npm", "start"]
