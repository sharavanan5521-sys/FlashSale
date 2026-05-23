"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.toProductResponse = toProductResponse;
function toProductResponse(product) {
    return {
        id: product.id,
        name: product.name,
        stock: product.stock,
        price: product.price,
    };
}
//# sourceMappingURL=product-response.mapper.js.map