"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateReservationUseCase = void 0;
const node_crypto_1 = require("node:crypto");
const product_not_found_error_1 = require("../../../inventory/domain/exceptions/product-not-found.error");
const reservation_1 = require("../../domain/entities/reservation");
class CreateReservationUseCase {
    constructor(productRepository, reservationRepository) {
        this.productRepository = productRepository;
        this.reservationRepository = reservationRepository;
    }
    async execute(command) {
        const product = await this.productRepository.findById(command.productId);
        if (!product) {
            throw new product_not_found_error_1.ProductNotFound(command.productId);
        }
        const reservation = reservation_1.Reservation.create({
            id: (0, node_crypto_1.randomUUID)(),
            productId: command.productId,
            holderId: command.userId,
            productStock: product.stock,
        });
        await this.reservationRepository.save(reservation);
        const remainingStock = await this.productRepository.decrementStock(command.productId);
        return {
            reservation,
            remainingStock,
        };
    }
}
exports.CreateReservationUseCase = CreateReservationUseCase;
//# sourceMappingURL=create-reservation.use-case.js.map