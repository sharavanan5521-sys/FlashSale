import { Product } from '../entities/product';

/**
 * Persistence port for {@link Product}.
 *
 * Application code depends on this interface so inventory can be backed by
 * in-memory storage in tests or a real database in production without
 * changing use cases.
 */
export interface IProductRepository {
  findById(id: string): Promise<Product | null>;

  /** Decrements stock by one for the given product. Returns remaining stock. */
  decrementStock(productId: string): Promise<number>;

  getAll(): Promise<Product[]>;
}
