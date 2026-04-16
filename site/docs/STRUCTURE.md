# Cấu trúc trang (New App)

## Tổng quan

- **Trang chủ (`/`)**: Landing page — hero, tính năng, CTA, chuẩn SEO.
- **Users**: Danh sách users, chi tiết user, chỉnh sửa (CRUD + cache).
- **Liên hệ**: Trang form liên hệ.

## Cấu trúc thư mục `app/`

```
app/
├── layout.tsx          # Layout gốc: metadata SEO, nav, footer
├── page.tsx            # Landing page (trang chủ)
├── globals.css         # Tailwind + biến theme
├── not-found.tsx       # 404
├── sitemap.ts          # Sitemap cho SEO
├── robots.ts           # robots.txt cho SEO
│
├── users/              # Khu vực Users
│   ├── page.tsx        # Danh sách users
│   ├── loading.tsx     # Skeleton danh sách
│   ├── error.tsx       # Error boundary danh sách
│   └── [userId]/
│       ├── page.tsx     # Chi tiết user
│       ├── loading.tsx
│       ├── error.tsx
│       ├── getUser.ts   # Helper có cache
│       └── edit/
│           ├── page.tsx
│           └── EditUserForm.tsx
│
├── contact/
│   ├── page.tsx
│   └── button.tsx
│
└── api/                # API Routes
    ├── users/
    │   ├── route.ts     # GET danh sách users
    │   └── [userId]/
    │       └── route.ts # GET / PUT / DELETE user
    └── hello/
        └── route.ts
```

## SEO đã cấu hình

- **Metadata**: `layout.tsx` — title template, description, openGraph, twitter, robots.
- **Trang chủ**: `page.tsx` — metadata riêng, JSON-LD (WebSite).
- **Sitemap**: `app/sitemap.ts` — sinh `/sitemap.xml`.
- **Robots**: `app/robots.ts` — cho phép index, disallow `/api/`, trỏ tới sitemap.
- **Viewport / themeColor**: Trong `layout.tsx`.
- **Ngôn ngữ**: `<html lang="vi">`.

## Biến môi trường gợi ý

- `NEXT_PUBLIC_SITE_URL`: URL gốc (vd: `https://yourdomain.com`) dùng cho metadata, sitemap, robots.
- `NEXT_URL`: URL app khi gọi API từ server (vd: `http://localhost:3000`).
