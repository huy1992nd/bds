import type { PriceItem } from "./types";

/**
 * Biggee.vn API — Giá nhà đất theo địa chỉ/tọa độ.
 * Tài liệu: https://docs.biggee.vn/open-api/api-gia-nha-dat
 * Đăng ký key: https://biggee.vn/thong-tin-api (Hotline/Zalo 0889441000, contact@biggee.vn)
 */
const BIGGEE_API_URL = "https://biggee.vn/api/dinhgianhadat";

type BiggeeDiaChi = {
  tinh_thanh?: string;
  quan_huyen?: string;
  phuong_xa?: string;
  duong_pho?: string;
  dia_chi_formatted?: string;
  uri_req?: string;
};

type BiggeeDinhGia = {
  dongia_tb_thap?: string;
  dongia_tb_cao?: string;
  dongia_thamkhao?: string;
  dientich_p50?: string;
  giaban_p50?: string;
};

type BiggeeLichSu = {
  dongia_quanhuyen?: string;
  dongia_sosanh?: string;
  ngay_xu_ly?: string;
};

type BiggeeResponse = {
  status?: number;
  data?: {
    diachi?: BiggeeDiaChi[];
    dinhgia?: BiggeeDinhGia;
    lichsu?: BiggeeLichSu[];
  };
};

function parsePrice(value: string | undefined): number {
  if (value == null || value === "") return 0;
  const n = Number(String(value).replace(/\D/g, ""));
  return Number.isNaN(n) ? 0 : n;
}

function toPriceDisplay(pricePerSqm: number): string {
  if (pricePerSqm >= 1_000_000_000) return `${(pricePerSqm / 1_000_000_000).toFixed(1)} tỷ/m²`;
  return `${Math.round(pricePerSqm / 1_000_000)} tr/m²`;
}

function inferCity(tinhThanh: string | undefined): "ha-noi" | "ho-chi-minh" {
  const t = (tinhThanh ?? "").toLowerCase();
  if (t.includes("hồ chí minh") || t.includes("hcm") || t.includes("tp.hcm")) return "ho-chi-minh";
  return "ha-noi";
}

function mapBiggeeToPriceItem(
  raw: BiggeeResponse,
  uriReq: string,
  index: number
): PriceItem | null {
  const data = raw?.data;
  const diachi = data?.diachi?.[0];
  const dinhgia = data?.dinhgia;
  const lichsu = data?.lichsu;

  if (!diachi || !dinhgia) return null;

  const district = diachi.quan_huyen || diachi.phuong_xa || "N/A";
  const city = inferCity(diachi.tinh_thanh);
  const cityLabel = city === "ho-chi-minh" ? "TP. Hồ Chí Minh" : "Hà Nội";

  const priceLow = parsePrice(dinhgia.dongia_tb_thap);
  const priceHigh = parsePrice(dinhgia.dongia_tb_cao);
  const priceRef = parsePrice(dinhgia.dongia_thamkhao);
  const pricePerSqm = priceRef || (priceLow + priceHigh) / 2 || priceLow || priceHigh;
  if (pricePerSqm <= 0) return null;

  let changePercent = 0;
  if (lichsu && lichsu.length >= 2) {
    const prev = parsePrice(lichsu[lichsu.length - 2]?.dongia_quanhuyen);
    const curr = parsePrice(lichsu[lichsu.length - 1]?.dongia_quanhuyen);
    if (prev > 0) changePercent = ((curr - prev) / prev) * 100;
  }

  const id = `biggee-${city}-${index}-${uriReq.slice(0, 12)}`;

  return {
    id,
    city,
    cityLabel,
    district,
    type: "nha-rieng",
    typeLabel: "Nhà đất",
    pricePerSqm,
    priceDisplay: toPriceDisplay(pricePerSqm),
    changePercent: Math.round(changePercent * 10) / 10,
    source: "Biggee.vn",
    updatedAt: new Date().toISOString().slice(0, 16).replace("T", " "),
  };
}

/**
 * Gọi API Biggee với một uri_req. Trả về mảng PriceItem hoặc null nếu lỗi.
 */
export async function fetchBiggeeOne(
  partnerKey: string,
  uriReq: string,
  index: number
): Promise<PriceItem | null> {
  try {
    const res = await fetch(BIGGEE_API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        partner_key: partnerKey,
        uri_req: uriReq,
      }),
      next: { revalidate: 300 },
    });
    if (!res.ok) return null;
    const raw: BiggeeResponse = await res.json();
    if (raw?.status !== 200) return null;
    return mapBiggeeToPriceItem(raw, uriReq, index);
  } catch {
    return null;
  }
}

/**
 * Lấy giá từ Biggee theo danh sách uri_req (mã địa chỉ do Biggee cung cấp).
 * BIGGEE_URI_REQ format: "uri1,uri2,..." hoặc "ha-noi:uri1,uri2|ho-chi-minh:uri3,uri4" để map city.
 */
export async function fetchFromBiggee(
  partnerKey: string,
  uriReqs: string,
  cityFilter?: "ha-noi" | "ho-chi-minh"
): Promise<PriceItem[]> {
  const list = uriReqs.split(",").map((s) => s.trim()).filter(Boolean);
  if (list.length === 0) return [];

  const results = await Promise.all(
    list.map((uriReq, i) => fetchBiggeeOne(partnerKey, uriReq, i))
  );

  const items = results.filter((r): r is PriceItem => r != null);
  if (cityFilter) return items.filter((i) => i.city === cityFilter);
  return items;
}
