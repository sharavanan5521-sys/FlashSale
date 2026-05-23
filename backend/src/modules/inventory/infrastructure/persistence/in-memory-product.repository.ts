import { Product } from '../../domain/entities/product';
import { ProductNotFound } from '../../domain/exceptions/product-not-found.error';
import { IProductRepository } from '../../domain/ports/i-product.repository';

const DEFAULT_PRODUCT = new Product({
  id: 'product_id-1',
  name: 'Iphone15',
  stock: 50,
  price: 7000,
});

/**
 * In-memory product store with a default catalog so the app can run without seed scripts.
 */
export class InMemoryProductRepository implements IProductRepository {
  private readonly products: Product[] = [DEFAULT_PRODUCT];

  async findById(id: string): Promise<Product | null> {
    const product = this.products.find((p) => p.id === id);
    return product ?? null;
  }

  async decrementStock(productId: string): Promise<number> {
    const index = this.products.findIndex((p) => p.id === productId);

    if (index === -1) {
      throw new ProductNotFound(productId);
    }

    const current = this.products[index];
    const updated = new Product({
      id: current.id,
      name: current.name,
      stock: current.stock - 1,
      price: current.price,
    });

    this.products[index] = updated;
    return updated.stock;
  }

  async getAll(): Promise<Product[]> {
    return [...this.products];
  }

  /** Resets to the default pre-seeded catalog. Use in test setup/teardown. */
  async clear(): Promise<void> {
    this.products.length = 0;
    this.products.push(DEFAULT_PRODUCT);
  }
}
