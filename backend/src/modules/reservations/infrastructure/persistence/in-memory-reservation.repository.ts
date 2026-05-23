import { Reservation } from '../../domain/entities/reservation';
import { IReservationRepository } from '../../domain/ports/i-reservation.repository';

/**
 * In-memory adapter for tests and local prototyping. Not for production traffic.
 */
export class InMemoryReservationRepository implements IReservationRepository {
  private readonly reservations: Reservation[] = [];

  async save(reservation: Reservation): Promise<void> {
    const index = this.reservations.findIndex((r) => r.id === reservation.id);

    if (index === -1) {
      this.reservations.push(reservation);
      return;
    }

    this.reservations[index] = reservation;
  }

  async findById(id: string): Promise<Reservation | null> {
    const reservation = this.reservations.find((r) => r.id === id);
    return reservation ?? null;
  }

  async findByUserId(userId: string): Promise<Reservation[]> {
    return this.reservations.filter((r) => r.holderId === userId);
  }

  async deleteById(id: string): Promise<void> {
    const index = this.reservations.findIndex((r) => r.id === id);

    if (index === -1) {
      return;
    }

    this.reservations.splice(index, 1);
  }

  /** Removes all stored reservations. Use in test setup/teardown. */
  async clear(): Promise<void> {
    this.reservations.length = 0;
  }
}
