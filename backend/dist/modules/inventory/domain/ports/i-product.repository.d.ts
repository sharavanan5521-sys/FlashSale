import { Product } from '../entities/product';
export interface IProductRepository {
    findById(id: string): Promise<Product | null>;
    decrementStock(productId: string): Promise<number>;
    getAll(): Promise<Product[]>;
}
