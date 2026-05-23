import { Controller, Get } from '@nestjs/common';

import { GetAllProductsUseCase } from '../../application/use-cases/get-all-products.use-case';
import { toProductResponse } from '../mappers/product-response.mapper';

@Controller('products')
export class ProductsController {
  constructor(private readonly getAllProductsUseCase: GetAllProductsUseCase) {}

  @Get()
  async getAll() {
    const products = await this.getAllProductsUseCase.execute();
    return products.map(toProductResponse);
  }
}
