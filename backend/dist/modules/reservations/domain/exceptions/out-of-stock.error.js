"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OutOfStock = void 0;
class OutOfStock extends Error {
    constructor(productId) {
        super(`Cannot reserve product "${productId}": out of stock`);
        this.name = 'OutOfStock';
        Object.setPrototypeOf(this, OutOfStock.prototype);
    }
}
exports.OutOfStock = OutOfStock;
//# sourceMappingURL=out-of-stock.error.js.map