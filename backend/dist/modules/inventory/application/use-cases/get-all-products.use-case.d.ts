import { Product } from '../../domain/entities/product';
import { IProductRepository } from '../../domain/ports/i-product.repository';
export declare class GetAllProductsUseCase {
    private readonly productRepository;
    constructor(productRepository: IProductRepository);
    execute(): Promise<Product[]>;
}
