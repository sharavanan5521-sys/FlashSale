export class ProductNotFound extends Error {
  constructor(productId: string) {
    super(`Product not found: ${productId}`);
    this.name = 'ProductNotFound';
    Object.setPrototypeOf(this, ProductNotFound.prototype);
  }
}
