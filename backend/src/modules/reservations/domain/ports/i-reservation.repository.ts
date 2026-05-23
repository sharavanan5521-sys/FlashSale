import { Reservation } from '../entities/reservation';

/**
 * Persistence port for {@link Reservation}.
 *
 * Use cases depend on this interface, not on Prisma, SQL, or Nest providers.
 * That keeps application logic testable (in-memory fakes) and lets us swap
 * storage (PostgreSQL today, another store later) without touching domain rules.
 *
 * Infrastructure implements this contract; the domain never imports outward.
 */
export interface IReservationRepository {
  save(reservation: Reservation): Promise<void>;

  findById(id: string): Promise<Reservation | null>;

  /** Returns all reservations for the given user (maps to `holderId` on the entity). */
  findByUserId(userId: string): Promise<Reservation[]>;

  deleteById(id: string): Promise<void>;
}
