"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const reservation_constants_1 = require("../constants/reservation.constants");
const out_of_stock_error_1 = require("../exceptions/out-of-stock.error");
const reservation_status_1 = require("../value-objects/reservation-status");
const reservation_1 = require("./reservation");
describe('Reservation.create', () => {
    const baseParams = {
        id: 'reservation-1',
        productId: 'product_id-1',
        holderId: 'user-1',
    };
    describe('when stock is available', () => {
        it('creates successfully and sets expiresAt to about 10 minutes from now', () => {
            const now = new Date('2026-05-23T12:00:00.000Z');
            const reservation = reservation_1.Reservation.create({
                ...baseParams,
                productStock: 5,
                now,
            });
            expect(reservation.id).toBe(baseParams.id);
            expect(reservation.productId).toBe(baseParams.productId);
            expect(reservation.holderId).toBe(baseParams.holderId);
            expect(reservation.status).toBe(reservation_status_1.ReservationStatus.Pending);
            expect(reservation.createdAt).toEqual(now);
            const expectedExpiresAt = new Date(now.getTime() + reservation_constants_1.RESERVATION_TTL_MS);
            expect(reservation.expiresAt.getTime()).toBe(expectedExpiresAt.getTime());
        });
    });
    describe('when stock is zero', () => {
        it('throws OutOfStock, not a generic Error', () => {
            try {
                reservation_1.Reservation.create({
                    ...baseParams,
                    productStock: 0,
                });
                throw new Error('Expected OutOfStock to be thrown');
            }
            catch (error) {
                expect(error).toBeInstanceOf(out_of_stock_error_1.OutOfStock);
                expect(error.constructor).toBe(out_of_stock_error_1.OutOfStock);
                expect(error.name).toBe('OutOfStock');
            }
        });
        it('includes the product id in the error message', () => {
            expect(() => reservation_1.Reservation.create({
                ...baseParams,
                productStock: 0,
            })).toThrow(`Cannot reserve product "${baseParams.productId}": out of stock`);
        });
    });
});
//# sourceMappingURL=reservation.spec.js.map