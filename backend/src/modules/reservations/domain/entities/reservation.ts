import { RESERVATION_TTL_MS } from '../constants/reservation.constants';
import { OutOfStock } from '../exceptions/out-of-stock.error';
import { ReservationStatus } from '../value-objects/reservation-status';

export type CreateReservationParams = {
  readonly id: string;
  readonly productId: string;
  readonly holderId: string;
  readonly productStock: number;
  /** Injectable clock for tests; defaults to current time. */
  readonly now?: Date;
};

type ReservationProps = {
  readonly id: string;
  readonly productId: string;
  readonly holderId: string;
  readonly status: ReservationStatus;
  readonly expiresAt: Date;
  readonly createdAt: Date;
};

/**
 * Domain entity for a temporary inventory hold.
 * Creation rules (stock check, expiry) live here so they are not duplicated
 * in controllers, use cases, or persistence adapters.
 */
export class Reservation {
  readonly id: string;
  readonly productId: string;
  readonly holderId: string;
  readonly status: ReservationStatus;
  readonly expiresAt: Date;
  readonly createdAt: Date;

  private constructor(props: ReservationProps) {
    this.id = props.id;
    this.productId = props.productId;
    this.holderId = props.holderId;
    this.status = props.status;
    this.expiresAt = props.expiresAt;
    this.createdAt = props.createdAt;
  }

  /**
   * Creates a new pending reservation. Throws {@link OutOfStock} when
   * {@link CreateReservationParams.productStock} is 0.
   */
  static create(params: CreateReservationParams): Reservation {
    if (params.productStock === 0) {
      throw new OutOfStock(params.productId);
    }

    const createdAt = params.now ?? new Date();
    const expiresAt = new Date(createdAt.getTime() + RESERVATION_TTL_MS);

    return new Reservation({
      id: params.id,
      productId: params.productId,
      holderId: params.holderId,
      status: ReservationStatus.Pending,
      expiresAt,
      createdAt,
    });
  }

  /** Rehydrates an existing reservation from persistence (no business rules re-run). */
  static restore(props: ReservationProps): Reservation {
    return new Reservation(props);
  }

  isExpired(at: Date = new Date()): boolean {
    return at.getTime() >= this.expiresAt.getTime();
  }
}
