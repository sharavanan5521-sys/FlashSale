"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Reservation = void 0;
const reservation_constants_1 = require("../constants/reservation.constants");
const out_of_stock_error_1 = require("../exceptions/out-of-stock.error");
const reservation_status_1 = require("../value-objects/reservation-status");
class Reservation {
    constructor(props) {
        this.id = props.id;
        this.productId = props.productId;
        this.holderId = props.holderId;
        this.status = props.status;
        this.expiresAt = props.expiresAt;
        this.createdAt = props.createdAt;
    }
    static create(params) {
        if (params.productStock === 0) {
            throw new out_of_stock_error_1.OutOfStock(params.productId);
        }
        const createdAt = params.now ?? new Date();
        const expiresAt = new Date(createdAt.getTime() + reservation_constants_1.RESERVATION_TTL_MS);
        return new Reservation({
            id: params.id,
            productId: params.productId,
            holderId: params.holderId,
            status: reservation_status_1.ReservationStatus.Pending,
            expiresAt,
            createdAt,
        });
    }
    static restore(props) {
        return new Reservation(props);
    }
    isExpired(at = new Date()) {
        return at.getTime() >= this.expiresAt.getTime();
    }
}
exports.Reservation = Reservation;
//# sourceMappingURL=reservation.js.map