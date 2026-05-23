import { RESERVATION_TTL_MS } from '../constants/reservation.constants';
import { OutOfStock } from '../exceptions/out-of-stock.error';
import { ReservationStatus } from '../value-objects/reservation-status';
import { Reservation } from './reservation';

describe('Reservation.create', () => {
  const baseParams = {
    id: 'reservation-1',
    productId: 'product_id-1',
    holderId: 'user-1',
  };

  describe('when stock is available', () => {
    it('creates successfully and sets expiresAt to about 10 minutes from now', () => {
      const now = new Date('2026-05-23T12:00:00.000Z');

      const reservation = Reservation.create({
        ...baseParams,
        productStock: 5,
        now,
      });

      expect(reservation.id).toBe(baseParams.id);
      expect(reservation.productId).toBe(baseParams.productId);
      expect(reservation.holderId).toBe(baseParams.holderId);
      expect(reservation.status).toBe(ReservationStatus.Pending);
      expect(reservation.createdAt).toEqual(now);

      const expectedExpiresAt = new Date(now.getTime() + RESERVATION_TTL_MS);
      expect(reservation.expiresAt.getTime()).toBe(expectedExpiresAt.getTime());
    });
  });

  describe('when stock is zero', () => {
    it('throws OutOfStock, not a generic Error', () => {
      try {
        Reservation.create({
          ...baseParams,
          productStock: 0,
        });
        throw new Error('Expected OutOfStock to be thrown');
      } catch (error) {
        expect(error).toBeInstanceOf(OutOfStock);
        expect((error as OutOfStock).constructor).toBe(OutOfStock);
        expect((error as OutOfStock).name).toBe('OutOfStock');
      }
    });

    it('includes the product id in the error message', () => {
      expect(() =>
        Reservation.create({
          ...baseParams,
          productStock: 0,
        }),
      ).toThrow(`Cannot reserve product "${baseParams.productId}": out of stock`);
    });
  });
});
