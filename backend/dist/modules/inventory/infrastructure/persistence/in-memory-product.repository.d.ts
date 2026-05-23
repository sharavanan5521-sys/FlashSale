import { Product } from '../../domain/entities/product';
import { IProductRepository } from '../../domain/ports/i-product.repository';
export declare class InMemoryProductRepository implements IProductRepository {
    private readonly products;
    findById(id: string): Promise<Product | null>;
    decrementStock(productId: string): Promise<number>;
    getAll(): Promise<Product[]>;
    clear(): Promise<void>;
}
