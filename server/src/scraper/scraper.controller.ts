import { Controller, Post } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { ScraperService } from './scraper.service';
import { ScraperRunResponseDto } from '../listings/listings-response.dto';

@ApiTags('scraper')
@Controller('scraper')
export class ScraperController {
  constructor(private readonly scraperService: ScraperService) {}

  @Post('run')
  @ApiOperation({ summary: 'Chạy scrape ngay (không đợi cron)' })
  @ApiResponse({ status: 201, description: 'Kết quả scrape', type: ScraperRunResponseDto })
  async runNow(): Promise<{ scraped: number; total: number }> {
    return this.scraperService.runScrape();
  }
}
