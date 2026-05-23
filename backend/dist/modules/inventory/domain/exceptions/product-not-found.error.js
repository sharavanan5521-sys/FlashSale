"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductNotFound = void 0;
class ProductNotFound extends Error {
    constructor(productId) {
        super(`Product not found: ${productId}`);
        this.name = 'ProductNotFound';
        Object.setPrototypeOf(this, ProductNotFound.prototype);
    }
}
exports.ProductNotFound = ProductNotFound;
//# sourceMappingURL=product-not-found.error.js.map