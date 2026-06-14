FROM node:20-alpine

WORKDIR /app

# Install dependencies first (better layer caching - only re-runs if package.json changes)
COPY package*.json ./
RUN npm install

# Copy source and build
COPY . .
RUN npm run build

# Make SQL Dir
RUN mkdir -p data

EXPOSE 3001

CMD ["node", "dist/main"]