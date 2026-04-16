# BDS Scraper Server (NestJS)

Server NestJS chạy cron hàng ngày scrape tin bất động sản từ [batdongsan.com.vn](https://batdongsan.com.vn/ban-can-ho-chung-cu-ha-noi), lưu SQLite và cung cấp API lấy dữ liệu.

## Yêu cầu

- Node.js 18+
- Playwright (sẽ cài browser khi chạy lần đầu)
- Build tools cho native module `better-sqlite3`:
  - **macOS**: Xcode Command Line Tools (`xcode-select --install`)
  - **Linux**: `build-essential`, `python3`

## Cài đặt

```bash
cd server
npm install
npx playwright install chromium
```

Nếu `npm install` lỗi khi build `better-sqlite3`, cài đủ build tools rồi chạy lại hoặc `npm install --ignore-scripts` rồi `npm rebuild better-sqlite3`.

## Chạy

```bash
# Development
npm run start:dev

# Production
npm run build && npm run start:prod
```

Server mặc định chạy tại **http://localhost:3001**.

## Swagger (OpenAPI)

- **Swagger UI**: http://localhost:3001/api/docs  
- **swagger.json (OpenAPI spec)**: http://localhost:3001/api/docs-json  

Sau khi chạy server, mở `/api/docs` để xem và gọi thử API; tải file spec tại `/api/docs-json`.

## API

- **GET /api/listings** – Lấy danh sách tin đã scrape  
  - Query: `limit` (mặc định 100, tối đa 500), `offset` (mặc định 0)  
  - Ví dụ: `GET /api/listings?limit=20&offset=0`

- **POST /api/scraper/run** – Chạy scrape ngay (không đợi cron)  
  - Trả về: `{ scraped, total }`

## Cron

- Scrape tự chạy **mỗi ngày lúc 02:00** (giờ máy).

## Database

- SQLite file: `data/bds.sqlite` (tự tạo khi chạy lần đầu).
- Bảng `listings`: title, price, area, location, url, externalId, scrapedAt.
