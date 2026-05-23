import { Module } from '@nestjs/common';

import { PRODUCT_REPOSITORY } from '../../common/tokens/repository.tokens';
import { GetAllProductsUseCase } from './application/use-cases/get-all-products.use-case';
import { IProductRepository } from './domain/ports/i-product.repository';
import { InMemoryProductRepository } from './infrastructure/persistence/in-memory-product.repository';
import { ProductsController } from './presentation/controllers/products.controller';

@Module({
  controllers: [ProductsController],
  providers: [
    {
      provide: PRODUCT_REPOSITORY,
      useClass: InMemoryProductRepository,
    },
    {
      provide: GetAllProductsUseCase,
      useFactory: (productRepository: IProductRepository) =>
        new GetAllProductsUseCase(productRepository),
      inject: [PRODUCT_REPOSITORY],
    },
  ],
  exports: [PRODUCT_REPOSITORY, GetAllProductsUseCase],
})
export class InventoryModule {}
