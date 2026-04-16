import { Injectable, Logger } from '@nestjs/common';
import { Cron } from '@nestjs/schedule';
import { chromium, Browser } from 'playwright';
import { ListingsService, ListingInput } from '../listings/listings.service';

const LISTING_URL =
  'https://batdongsan.com.vn/ban-can-ho-chung-cu-ha-noi';
const MAX_PAGES = 5;
/** Location mặc định khi không parse được từ trang (crawl trang Hà Nội) */
const DEFAULT_LOCATION = 'Hà Nội';

@Injectable()
export class ScraperService {
  private readonly logger = new Logger(ScraperService.name);

  constructor(private readonly listingsService: ListingsService) {}

  /** Cron chạy mỗi ngày lúc 02:00 (giờ local) */
  @Cron('0 2 * * *')
  async handleDailyScrape(): Promise<void> {
    await this.runScrape();
  }

  async runScrape(): Promise<{ scraped: number; total: number }> {
    this.logger.log('Bắt đầu scrape batdongsan.com.vn');
    let browser: Browser | null = null;
    const allItems: ListingInput[] = [];

    try {
      browser = await chromium.launch({
        headless: true,
        args: ['--no-sandbox', '--disable-setuid-sandbox'],
      });
      const context = await browser.newContext({
        userAgent:
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        viewport: { width: 1280, height: 720 },
      });

      for (let pageNum = 1; pageNum <= MAX_PAGES; pageNum++) {
        const url = pageNum === 1 ? LISTING_URL : `${LISTING_URL}/p${pageNum}`;
        this.logger.log(`Đang lấy trang ${pageNum}: ${url}`);
        const items = await this.scrapePage(context, url);
        allItems.push(...items);
        this.logger.log(`Trang ${pageNum}: ${items.length} tin`);
        await this.delay(1500);
      }

      const { inserted, updated } = await this.listingsService.saveMany(allItems);
      this.logger.log(
        `Hoàn thành: ${inserted} tin mới, ${updated} tin cập nhật / ${allItems.length} tin lấy được`,
      );
      return { scraped: inserted + updated, total: allItems.length };
    } finally {
      if (browser) await browser.close();
    }
  }

  private async scrapePage(
    context: Awaited<ReturnType<Browser['newContext']>>,
    url: string,
  ): Promise<ListingInput[]> {
    const page = await context.newPage();
    const items: ListingInput[] = [];

    try {
      await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 });
      await page.waitForSelector('a[href*="/ban-can-ho-chung-cu-"][href*="-pr"]', {
        timeout: 15000,
      });

      const cards = await page.$$eval(
        'a[href*="/ban-can-ho-chung-cu-"][href*="-pr"]',
        (links) => {
          const seen = new Set<string>();
          return links
            .filter((a) => {
              const href = (a.getAttribute('href') || '').trim();
              const full = href.startsWith('http') ? href : `https://batdongsan.com.vn${href.startsWith('/') ? href : '/' + href}`;
              if (seen.has(full)) return false;
              seen.add(full);
              return /-pr\d+/.test(href);
            })
            .slice(0, 30)
            .map((a) => {
              const href = (a.getAttribute('href') || '').trim();
              const full = href.startsWith('http') ? href : `https://batdongsan.com.vn${href.startsWith('/') ? href : '/' + href}`;
              const titleEl = a.querySelector('span.js__card-title, [class*="title"], h3') || a;
              const title = (titleEl?.textContent || a.textContent || '').trim().slice(0, 500);
              const meta = (a.querySelector('[class*="price"], [class*="area"], [class*="location"]')?.textContent || a.textContent || '').trim();
              return { href: full, title, meta };
            });
        },
      );

      for (const card of cards) {
        const externalId = card.href.match(/-pr(\d+)/)?.[1] || null;
        const { price, area, location } = this.parseMeta(card.meta);
        const title = card.title || 'Không có tiêu đề';
        if (!title || title.length < 5) continue;
        items.push({
          title,
          price: price || null,
          area: area || null,
          location: location?.trim() || DEFAULT_LOCATION,
          url: card.href,
          externalId,
        });
      }
    } catch (err) {
      this.logger.warn(`Lỗi scrape ${url}: ${err instanceof Error ? err.message : String(err)}`);
    } finally {
      await page.close();
    }

    return items;
  }

  private parseMeta(meta: string): { price: string | null; area: string | null; location: string | null } {
    let price: string | null = null;
    let area: string | null = null;
    let location: string | null = null;

    const priceMatch = meta.match(/([\d,\.]+\s*tỷ|Giá thỏa thuận)/i);
    if (priceMatch) price = priceMatch[1].trim();

    const areaMatch = meta.match(/([\d,\.]+)\s*m²/);
    if (areaMatch) area = `${areaMatch[1].replace(/,/g, '.')} m²`;

    const locationMatch = meta.match(/([A-Za-zÀ-ỹ\s]+,\s*[A-Za-zÀ-ỹ\s]+)(?=\s*·|\s*Đăng|$)/);
    if (locationMatch) location = locationMatch[1].trim();

    return { price, area, location };
  }

  private delay(ms: number): Promise<void> {
    return new Promise((r) => setTimeout(r, ms));
  }
}
