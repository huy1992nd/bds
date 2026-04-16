# BDS – Real Estate Listings & Price Dashboard

Monorepo that aggregates real estate listings and price data (Hanoi, Ho Chi Minh City). The backend scrapes data from [batdongsan.com.vn](https://batdongsan.com.vn), stores it in SQLite, and exposes an API; the frontend is a Next.js app with a dashboard for prices and listings.

## Tech Stack

| Part | Stack |
|------|--------|
| **Frontend** | Next.js 16, React 19, Tailwind CSS |
| **Backend** | NestJS, TypeORM, SQLite, Playwright (scraping) |
| **Monorepo** | npm workspaces + Turborepo |

## Requirements

- **Node.js** 18+
- **Playwright** (Chromium browser; install when running the server for the first time)
- **Build tools** for the native module `better-sqlite3`:
  - **macOS**: Xcode Command Line Tools (`xcode-select --install`)
  - **Linux**: `build-essential`, `python3`

## Installation

From the project root:

```bash
# Install dependencies for the whole monorepo (site + server)
npm install

# Install Chromium for Playwright (backend scraping)
cd server && npx playwright install chromium && cd ..
```

If `npm install` fails while building `better-sqlite3`, install the build tools above and try again, or run:

```bash
npm install --ignore-scripts
cd server && npm rebuild better-sqlite3
```

## Running the Project

### Run both Frontend and Backend (Turborepo)

From the `bds` root:

```bash
npm run dev
```

This runs in parallel:

- **Frontend (site)**: [http://localhost:3000](http://localhost:3000) – Next.js
- **Backend (server)**: [http://localhost:3001](http://localhost:3001) – NestJS API

### Chỉ chạy Frontend hoặc Backend (Turbo)

Từ thư mục gốc `bds`:

```bash
# Chỉ frontend (site)
npm run dev:site

# Chỉ backend (server)
npm run dev:server
```

Hoặc dùng filter:

```bash
# Frontend only
npx turbo run dev --filter=new-app

# Backend only
npx turbo run dev --filter=bds-scraper-server
```

Or run from each directory:

```bash
# Frontend
cd site && npm run dev

# Backend
cd server && npm run dev
```

### Build and run for production

```bash
# Build everything
npm run build

# Run production (run in each directory or use a process manager)
npm run start
```

## Chat “Hỏi đáp BĐS” (CopilotKit)

Trang **Hỏi đáp BĐS** (`/chat`) dùng [CopilotKit](https://docs.copilotkit.ai) để người dùng chat với bot về thông tin bất động sản (giá nhà đất, thị trường Hà Nội & TP.HCM). Bot trả lời bằng tiếng Việt dựa trên hướng dẫn hệ thống.

- **Migration V2**: Dùng `@copilotkit/react-core/v2` (xem [Migrate to V2](https://docs.copilotkit.ai/troubleshooting/migrate-to-v2)).
- **Backend**: API route `/api/copilotkit` dùng `@copilotkit/runtime` + `OpenAIAdapter` với endpoint **OpenAI-compatible** (mặc định: **AI Portal** — model `Gemini-3.1-Pro`).
- Trang `/chat` bật **`useSingleEndpoint`** trên `CopilotKitProvider` để client chỉ gọi **một** URL `POST /api/copilotkit` (JSON method `agent/connect`, `agent/run`, …). Nếu tắt, mặc định dùng nhiều path `/api/copilotkit/agent/...` dễ **404** với Next.js App Router.

Tạo file `site/.env.local` (không commit):

```bash
# Bắt buộc: key từ AI Portal (hoặc dùng OPENAI_API_KEY nếu bạn trỏ sang OpenAI thật)
AIPORTAL_API_KEY=your-key-here

# Tuỳ chọn (mặc định như dưới — chỉnh nếu portal đổi host hoặc model)
AIPORTAL_BASE_URL=https://aiportalapi.stu-platform.live/jpe/v1
AIPORTAL_MODEL=Gemini-3.1-Pro
```

Nếu gateway báo 404 trên `…/v1/chat/completions`, thử `AIPORTAL_BASE_URL=https://aiportalapi.stu-platform.live/jpe` (không thêm `/v1`) tùy cách portal cấu hình.

Sau đó chạy site và mở [http://localhost:3000/chat](http://localhost:3000/chat).

## Running with Docker

You need [Docker](https://docs.docker.com/get-docker/) and [Docker Compose](https://docs.docker.com/compose/install/) installed.

### Build and run everything (frontend + backend)

From the `bds` root:

```bash
docker compose up --build
```

The first run will build images and pull base images (may take a few minutes). When up:

- **Frontend**: [http://localhost:3000](http://localhost:3000)
- **Backend API**: [http://localhost:3001](http://localhost:3001)
- **Swagger**: [http://localhost:3001/api-docs](http://localhost:3001/api-docs)

### Run in the background (detached)

```bash
docker compose up -d --build
```

### Stop and remove containers

```bash
docker compose down
```

### Build or run a single service

```bash
# Build only
docker compose build

# Run server only
docker compose up server

# Run site only (server must be running for the API to work)
docker compose up site
```

### SQLite data (backend)

The database is stored in the **volume** `server_data`. To wipe data and start fresh:

```bash
docker compose down -v
docker compose up --build
```

### Environment variables (Docker)

- **site**: `BDS_API_URL=http://server:3001` (default in compose; frontend calls the API via the `server` service name).
- **server**: `PORT=3001`; SQLite data lives in the volume mounted at `/app/data`.

## Project structure

```
bds/
├── package.json       # Root: workspaces + turbo scripts
├── turbo.json         # Turborepo config
├── docker-compose.yml # Run frontend + backend with Docker
├── site/              # Next.js – Frontend
│   ├── app/           # App Router, dashboard, API proxy
│   ├── Dockerfile
│   └── package.json
└── server/            # NestJS – Backend
    ├── src/           # API, scraper, cron
    ├── data/          # SQLite (bds.sqlite) – volume when using Docker
    ├── Dockerfile     # Base image includes Chromium for Playwright
    └── package.json
```

## Backend API

- **Base URL**: http://localhost:3001  
- **Swagger (OpenAPI)**: http://localhost:3001/api-docs  

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/listings` | List scraped listings (query: `limit`, `offset`) |
| POST | `/api/scraper/run` | Run scrape immediately (no cron wait) |

The frontend talks to the backend via the Next.js proxy: `/api/listings` on the site forwards to the backend (configured with `BDS_API_URL`, default `http://localhost:3001`).

## Cron

The backend runs scraping automatically **every day at 02:00** (server local time). SQLite database: `server/data/bds.sqlite`.

## Root scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Run dev for both frontend and backend (turbo) |
| `npm run build` | Build both site and server |
| `npm run start` | Run production build (after building) |
| `npm run lint` | Lint packages that have lint configured |

---

If something fails, ensure Node 18+, build tools, and `npx playwright install chromium` in `server` are set up.
