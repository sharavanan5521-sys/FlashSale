"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.toCreateReservationResponse = toCreateReservationResponse;
function toCreateReservationResponse(result) {
    const { reservation, remainingStock } = result;
    return {
        id: reservation.id,
        productId: reservation.productId,
        userId: reservation.holderId,
        status: reservation.status,
        expiresAt: reservation.expiresAt.toISOString(),
        createdAt: reservation.createdAt.toISOString(),
        remainingStock,
    };
}
//# sourceMappingURL=create-reservation-response.mapper.js.map