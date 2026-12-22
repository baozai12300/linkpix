FROM node:20-bookworm-slim

# Install Chromium for headless browser rendering fallback (AliExpress / Amazon / SPA stores)
RUN apt-get update && apt-get install -y --no-install-recommends \
    chromium \
    ca-certificates \
    fonts-liberation \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci --omit=dev

COPY server ./server
COPY public ./public

ENV NODE_ENV=production \
    PORT=3456 \
    PUPPETEER_EXECUTABLE_PATH=/usr/bin/chromium

EXPOSE 3456

USER node

CMD ["node", "server/index.js"]
