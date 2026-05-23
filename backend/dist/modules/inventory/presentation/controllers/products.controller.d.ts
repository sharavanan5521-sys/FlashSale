import { GetAllProductsUseCase } from '../../application/use-cases/get-all-products.use-case';
export declare class ProductsController {
    private readonly getAllProductsUseCase;
    constructor(getAllProductsUseCase: GetAllProductsUseCase);
    getAll(): Promise<import("../dto/product-response.dto").ProductResponseDto[]>;
}
