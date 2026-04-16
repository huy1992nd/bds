# ---- Build ----
FROM node:20-bookworm-slim AS builder
WORKDIR /app

# Copy root workspace files and workspace package manifests so npm ci can run
COPY package.json package-lock.json ./
COPY server/package.json server/package.json
COPY site/package.json site/package.json

RUN npm ci

# Copy full server and site source (needed for workspace build)
COPY server ./server
COPY site ./site

RUN npm run build --workspace=bds-scraper-server

# ---- Runner (Node + Playwright Chromium for scraping) ----
FROM node:20-bookworm AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=3001
EXPOSE 3001

# Build deps for better-sqlite3; deps for Playwright (Chromium)
RUN apt-get update && apt-get install -y --no-install-recommends \
    ca-certificates \
    python3 \
    make \
    g++ \
    && apt-get clean && rm -rf /var/lib/apt/lists/*

COPY package.json package-lock.json ./
COPY server/package.json server/package.json
COPY site/package.json site/package.json
RUN npm ci --omit=dev

# Install Chromium for Playwright (before COPY dist so this layer is cached when only code changes)
# Do not use cache mount here: browser must live in the image so the container has it at runtime.
RUN npx playwright install chromium --with-deps

COPY --from=builder /app/server/dist ./dist

# SQLite data dir (mount volume in docker-compose)
RUN mkdir -p /app/data

CMD ["node", "dist/main.js"]
