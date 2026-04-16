import { Controller, Get, Query, ParseIntPipe, DefaultValuePipe } from '@nestjs/common';
import { ApiOperation, ApiQuery, ApiResponse, ApiTags } from '@nestjs/swagger';
import { ListingsResponseDto } from './listings-response.dto';
import { ListingsService } from './listings.service';

@ApiTags('listings')
@Controller('listings')
export class ListingsController {
  constructor(private readonly listingsService: ListingsService) {}

  @Get()
  @ApiOperation({ summary: 'Lấy danh sách tin bất động sản đã scrape' })
  @ApiQuery({ name: 'limit', required: false, type: Number, description: 'Số bản ghi (mặc định 100, tối đa 500)' })
  @ApiQuery({ name: 'offset', required: false, type: Number, description: 'Vị trí bắt đầu (phân trang)' })
  @ApiResponse({ status: 200, description: 'Trả về danh sách và tổng số', type: ListingsResponseDto })
  async getListings(
    @Query('limit', new DefaultValuePipe(100), ParseIntPipe) limit: number,
    @Query('offset', new DefaultValuePipe(0), ParseIntPipe) offset: number,
  ) {
    return this.listingsService.findAll(limit, offset);
  }

  @Get('price-stats')
  @ApiOperation({ summary: 'Bảng giá theo quận (tổng hợp từ tin rao) - cho dashboard FE' })
  @ApiQuery({ name: 'city', required: false, description: 'ha-noi | ho-chi-minh' })
  @ApiResponse({ status: 200, description: 'Mảng item bảng giá (cùng format PriceItem)' })
  async getPriceStats(@Query('city') city?: string) {
    return this.listingsService.getPriceStats(city);
  }
}
