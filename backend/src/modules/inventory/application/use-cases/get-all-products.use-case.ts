import { Product } from '../../domain/entities/product';
import { IProductRepository } from '../../domain/ports/i-product.repository';

export class GetAllProductsUseCase {
  constructor(private readonly productRepository: IProductRepository) {}

  async execute(): Promise<Product[]> {
    return this.productRepository.getAll();
  }
}
