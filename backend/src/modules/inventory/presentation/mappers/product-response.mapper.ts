import { Product } from '../../domain/entities/product';
import { ProductResponseDto } from '../dto/product-response.dto';

export function toProductResponse(product: Product): ProductResponseDto {
  return {
    id: product.id,
    name: product.name,
    stock: product.stock,
    price: product.price,
  };
}
