"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetAllProductsUseCase = void 0;
class GetAllProductsUseCase {
    constructor(productRepository) {
        this.productRepository = productRepository;
    }
    async execute() {
        return this.productRepository.getAll();
    }
}
exports.GetAllProductsUseCase = GetAllProductsUseCase;
//# sourceMappingURL=get-all-products.use-case.js.map