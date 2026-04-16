import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class ListingDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 'Bán căn hộ 2PN view đẹp' })
  title: string;

  @ApiPropertyOptional({ example: '3,5 tỷ', nullable: true })
  price: string | null;

  @ApiPropertyOptional({ example: '65 m²', nullable: true })
  area: string | null;

  @ApiPropertyOptional({ example: 'Cầu Giấy, Hà Nội', nullable: true })
  location: string | null;

  @ApiProperty({ example: 'https://batdongsan.com.vn/...' })
  url: string;

  @ApiPropertyOptional({ example: '44783891', nullable: true })
  externalId: string | null;

  @ApiProperty({ example: '2026-02-24T10:00:00.000Z' })
  scrapedAt: string;
}

export class ListingsResponseDto {
  @ApiProperty({ type: [ListingDto] })
  data: ListingDto[];

  @ApiProperty({ example: 100 })
  total: number;
}

export class ScraperRunResponseDto {
  @ApiProperty({ example: 45, description: 'Số tin mới đã lưu' })
  scraped: number;

  @ApiProperty({ example: 90, description: 'Tổng số tin lấy được' })
  total: number;
}
