export class OutOfStock extends Error {
  constructor(productId: string) {
    super(`Cannot reserve product "${productId}": out of stock`);
    this.name = 'OutOfStock';
    Object.setPrototypeOf(this, OutOfStock.prototype);
  }
}
