"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InMemoryProductRepository = void 0;
const product_1 = require("../../domain/entities/product");
const product_not_found_error_1 = require("../../domain/exceptions/product-not-found.error");
const DEFAULT_PRODUCT = new product_1.Product({
    id: 'product_id-1',
    name: 'Iphone15',
    stock: 50,
    price: 7000,
});
class InMemoryProductRepository {
    constructor() {
        this.products = [DEFAULT_PRODUCT];
    }
    async findById(id) {
        const product = this.products.find((p) => p.id === id);
        return product ?? null;
    }
    async decrementStock(productId) {
        const index = this.products.findIndex((p) => p.id === productId);
        if (index === -1) {
            throw new product_not_found_error_1.ProductNotFound(productId);
        }
        const current = this.products[index];
        const updated = new product_1.Product({
            id: current.id,
            name: current.name,
            stock: current.stock - 1,
            price: current.price,
        });
        this.products[index] = updated;
        return updated.stock;
    }
    async getAll() {
        return [...this.products];
    }
    async clear() {
        this.products.length = 0;
        this.products.push(DEFAULT_PRODUCT);
    }
}
exports.InMemoryProductRepository = InMemoryProductRepository;
//# sourceMappingURL=in-memory-product.repository.js.map