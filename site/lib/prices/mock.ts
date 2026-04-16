import type { PriceItem } from "./types";

export function getMockPrices(city?: "ha-noi" | "ho-chi-minh"): PriceItem[] {
  const now = new Date();
  const formatDate = (d: Date) => d.toISOString().slice(0, 16).replace("T", " ");

  const haNoi: PriceItem[] = [
    { id: "hn-1", city: "ha-noi", cityLabel: "Hà Nội", district: "Ba Đình", type: "chung-cu", typeLabel: "Chung cư", pricePerSqm: 45_000_000, priceDisplay: "45 tr/m²", changePercent: 2.1, source: "Batdongsan.com.vn", updatedAt: formatDate(now) },
    { id: "hn-2", city: "ha-noi", cityLabel: "Hà Nội", district: "Cầu Giấy", type: "chung-cu", typeLabel: "Chung cư", pricePerSqm: 42_000_000, priceDisplay: "42 tr/m²", changePercent: 1.5, source: "Batdongsan.com.vn", updatedAt: formatDate(now) },
    { id: "hn-3", city: "ha-noi", cityLabel: "Hà Nội", district: "Đống Đa", type: "chung-cu", typeLabel: "Chung cư", pricePerSqm: 48_000_000, priceDisplay: "48 tr/m²", changePercent: -0.3, source: "Muaban.net", updatedAt: formatDate(now) },
    { id: "hn-4", city: "ha-noi", cityLabel: "Hà Nội", district: "Hai Bà Trưng", type: "nha-rieng", typeLabel: "Nhà riêng", pricePerSqm: 85_000_000, priceDisplay: "85 tr/m²", changePercent: 3.2, source: "Batdongsan.com.vn", updatedAt: formatDate(now) },
    { id: "hn-5", city: "ha-noi", cityLabel: "Hà Nội", district: "Hoàn Kiếm", type: "nha-rieng", typeLabel: "Nhà riêng", pricePerSqm: 120_000_000, priceDisplay: "120 tr/m²", changePercent: 1.8, source: "Batdongsan.com.vn", updatedAt: formatDate(now) },
    { id: "hn-6", city: "ha-noi", cityLabel: "Hà Nội", district: "Nam Từ Liêm", type: "dat-nen", typeLabel: "Đất nền", pricePerSqm: 35_000_000, priceDisplay: "35 tr/m²", changePercent: 4.0, source: "Muaban.net", updatedAt: formatDate(now) },
    { id: "hn-7", city: "ha-noi", cityLabel: "Hà Nội", district: "Tây Hồ", type: "chung-cu", typeLabel: "Chung cư", pricePerSqm: 55_000_000, priceDisplay: "55 tr/m²", changePercent: 2.5, source: "Batdongsan.com.vn", updatedAt: formatDate(now) },
    { id: "hn-8", city: "ha-noi", cityLabel: "Hà Nội", district: "Thanh Xuân", type: "chung-cu", typeLabel: "Chung cư", pricePerSqm: 40_000_000, priceDisplay: "40 tr/m²", changePercent: 1.2, source: "Muaban.net", updatedAt: formatDate(now) },
  ];

  const hcm: PriceItem[] = [
    { id: "hcm-1", city: "ho-chi-minh", cityLabel: "TP. Hồ Chí Minh", district: "Quận 1", type: "chung-cu", typeLabel: "Chung cư", pricePerSqm: 65_000_000, priceDisplay: "65 tr/m²", changePercent: 2.8, source: "Batdongsan.com.vn", updatedAt: formatDate(now) },
    { id: "hcm-2", city: "ho-chi-minh", cityLabel: "TP. Hồ Chí Minh", district: "Quận 1", type: "nha-rieng", typeLabel: "Nhà riêng", pricePerSqm: 180_000_000, priceDisplay: "180 tr/m²", changePercent: 1.5, source: "Batdongsan.com.vn", updatedAt: formatDate(now) },
    { id: "hcm-3", city: "ho-chi-minh", cityLabel: "TP. Hồ Chí Minh", district: "Quận 3", type: "chung-cu", typeLabel: "Chung cư", pricePerSqm: 58_000_000, priceDisplay: "58 tr/m²", changePercent: 1.0, source: "Muaban.net", updatedAt: formatDate(now) },
    { id: "hcm-4", city: "ho-chi-minh", cityLabel: "TP. Hồ Chí Minh", district: "Quận 4", type: "chung-cu", typeLabel: "Chung cư", pricePerSqm: 45_000_000, priceDisplay: "45 tr/m²", changePercent: 3.2, source: "Batdongsan.com.vn", updatedAt: formatDate(now) },
    { id: "hcm-5", city: "ho-chi-minh", cityLabel: "TP. Hồ Chí Minh", district: "Quận 7", type: "chung-cu", typeLabel: "Chung cư", pricePerSqm: 52_000_000, priceDisplay: "52 tr/m²", changePercent: 2.0, source: "Batdongsan.com.vn", updatedAt: formatDate(now) },
    { id: "hcm-6", city: "ho-chi-minh", cityLabel: "TP. Hồ Chí Minh", district: "Bình Thạnh", type: "dat-nen", typeLabel: "Đất nền", pricePerSqm: 95_000_000, priceDisplay: "95 tr/m²", changePercent: -0.5, source: "Muaban.net", updatedAt: formatDate(now) },
    { id: "hcm-7", city: "ho-chi-minh", cityLabel: "TP. Hồ Chí Minh", district: "Phú Nhuận", type: "nha-rieng", typeLabel: "Nhà riêng", pricePerSqm: 125_000_000, priceDisplay: "125 tr/m²", changePercent: 2.2, source: "Batdongsan.com.vn", updatedAt: formatDate(now) },
    { id: "hcm-8", city: "ho-chi-minh", cityLabel: "TP. Hồ Chí Minh", district: "Thủ Đức", type: "chung-cu", typeLabel: "Chung cư", pricePerSqm: 38_000_000, priceDisplay: "38 tr/m²", changePercent: 4.5, source: "Batdongsan.com.vn", updatedAt: formatDate(now) },
  ];

  if (city === "ha-noi") return haNoi;
  if (city === "ho-chi-minh") return hcm;
  return [...haNoi, ...hcm];
}
