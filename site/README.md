This is a [Next.js](https://nextjs.org) project — **Giá nhà đất**: tổng hợp giá BĐS Hà Nội & TP. Hồ Chí Minh.

## Dữ liệu giá (API động)

Bảng giá (`/dashboard`) mặc định dùng **dữ liệu mẫu**. Để hiển thị **giá động** từ API:

1. **Biggee.vn** — Đăng ký API tại [biggee.vn/thong-tin-api](https://biggee.vn/thong-tin-api) (Hotline/Zalo 0889441000, contact@biggee.vn). Tài liệu: [docs.biggee.vn/open-api/api-gia-nha-dat](https://docs.biggee.vn/open-api/api-gia-nha-dat).
2. Thêm vào `.env`:
   - `BIGGEE_PARTNER_KEY` — mã đối tác do Biggee cung cấp
   - `BIGGEE_URI_REQ` — mã địa chỉ (uri_req), nhiều mã cách nhau bằng dấu phẩy
3. Khởi động lại server. Khi có dữ liệu từ Biggee, dashboard sẽ hiển thị badge "Nguồn: Biggee.vn".

Xem `.env.example` để biết format.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
