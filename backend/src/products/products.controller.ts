import { Controller, Post, Body } from '@nestjs/common';
import { ProductsService } from './products.service';

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Post()
  create(@Body() createProductDto: { name: string; description: string; price: number; companyId: string; imageUrl?: string }) {
    return this.productsService.create({
      ...createProductDto,
      price: Number(createProductDto.price)
    });
  }
}
