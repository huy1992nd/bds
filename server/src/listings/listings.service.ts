import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Listing } from './listing.entity';

export interface ListingInput {
  title: string;
  price: string | null;
  area: string | null;
  location: string | null;
  url: string;
  externalId: string | null;
}

/** Location mặc định khi crawl trang Hà Nội */
const DEFAULT_LOCATION = 'Hà Nội';

@Injectable()
export class ListingsService {
  constructor(
    @InjectRepository(Listing)
    private readonly listingRepo: Repository<Listing>,
  ) {}

  async saveMany(items: ListingInput[]): Promise<{ inserted: number; updated: number }> {
    let inserted = 0;
    let updated = 0;
    const locationDefault = (item: ListingInput) =>
      (item.location?.trim() || DEFAULT_LOCATION) as string;

    for (const item of items) {
      const location = locationDefault(item);
      const existing = await this.listingRepo.findOne({ where: { url: item.url } });
      if (existing) {
        existing.title = item.title;
        existing.price = item.price ?? null;
        existing.area = item.area ?? null;
        existing.location = location;
        existing.externalId = item.externalId ?? null;
        existing.scrapedAt = new Date();
        await this.listingRepo.save(existing);
        updated++;
      } else {
        const toSave = this.listingRepo.create({ ...item, location });
        await this.listingRepo.save(toSave);
        inserted++;
      }
    }
    return { inserted, updated };
  }

  async findAll(limit = 100, offset = 0): Promise<{ data: Listing[]; total: number }> {
    const [data, total] = await this.listingRepo.findAndCount({
      order: { scrapedAt: 'DESC' },
      take: Math.min(limit, 500),
      skip: offset,
    });
    return { data, total };
  }

  /** Tổng hợp từ listings thành bảng giá theo quận (để FE dashboard dùng) */
  async getPriceStats(city?: string): Promise<PriceStatsItem[]> {
    if (city === 'ho-chi-minh') return []; // scraper chỉ lấy Hà Nội
    const listings = await this.listingRepo.find({
      order: { scrapedAt: 'DESC' },
      take: 2000,
    });
    const byDistrict = new Map<string, { totalPrice: number; totalArea: number; count: number; lastUpdated: Date }>();
    for (const row of listings) {
      const district = this.normalizeDistrict(row.location);
      if (!district) continue;
      const priceVnd = this.parsePriceVnd(row.price);
      const areaSqm = this.parseAreaSqm(row.area);
      if (priceVnd == null || areaSqm == null || areaSqm <= 0) continue;
      const pricePerSqm = priceVnd / areaSqm;
      const cur = byDistrict.get(district);
      if (!cur) {
        byDistrict.set(district, {
          totalPrice: pricePerSqm,
          totalArea: 1,
          count: 1,
          lastUpdated: row.scrapedAt,
        });
      } else {
        cur.totalPrice += pricePerSqm;
        cur.totalArea += 1;
        cur.count += 1;
        if (row.scrapedAt > cur.lastUpdated) cur.lastUpdated = row.scrapedAt;
      }
    }
    const result: PriceStatsItem[] = [];
    let id = 0;
    for (const [district, agg] of byDistrict.entries()) {
      id++;
      const pricePerSqm = Math.round(agg.totalPrice / agg.totalArea);
      result.push({
        id: `be-${id}`,
        city: 'ha-noi',
        cityLabel: 'Hà Nội',
        district,
        type: 'chung-cu',
        typeLabel: 'Chung cư',
        pricePerSqm,
        priceDisplay: this.formatPriceDisplay(pricePerSqm),
        changePercent: 0,
        source: 'Batdongsan.com.vn',
        updatedAt: agg.lastUpdated.toISOString(),
      });
    }
    return result.sort((a, b) => a.district.localeCompare(b.district));
  }

  private normalizeDistrict(location: string | null): string | null {
    if (!location || !location.trim()) return null;
    const parts = location.split(',').map((s) => s.trim()).filter(Boolean);
    if (parts.length === 0) return null;
    const cityNames = ['Hà Nội', 'TP. Hồ Chí Minh'];
    const notCity = parts.filter((p) => !cityNames.includes(p));
    return notCity.length > 0 ? notCity[notCity.length - 1] : parts[0];
  }

  private parsePriceVnd(s: string | null): number | null {
    if (!s || !s.trim()) return null;
    const t = s.trim().replace(/,/g, '.');
    const tyMatch = t.match(/^([\d.]+)\s*tỷ/i);
    if (tyMatch) return parseFloat(tyMatch[1]) * 1e9;
    const trMatch = t.match(/([\d.]+)\s*tr/i);
    if (trMatch) return parseFloat(trMatch[1]) * 1e6;
    return null;
  }

  private parseAreaSqm(s: string | null): number | null {
    if (!s || !s.trim()) return null;
    const m = s.trim().replace(/,/g, '.').match(/([\d.]+)\s*m²/i);
    return m ? parseFloat(m[1]) : null;
  }

  private formatPriceDisplay(pricePerSqm: number): string {
    if (pricePerSqm >= 1e9) return `${(pricePerSqm / 1e9).toFixed(1)} tỷ/m²`;
    return `${Math.round(pricePerSqm / 1e6)} tr/m²`;
  }
}

export interface PriceStatsItem {
  id: string;
  city: string;
  cityLabel: string;
  district: string;
  type: string;
  typeLabel: string;
  pricePerSqm: number;
  priceDisplay: string;
  changePercent: number;
  source: string;
  updatedAt: string;
}
