import { Reservation } from '../../domain/entities/reservation';
import { IReservationRepository } from '../../domain/ports/i-reservation.repository';
export declare class InMemoryReservationRepository implements IReservationRepository {
    private readonly reservations;
    save(reservation: Reservation): Promise<void>;
    findById(id: string): Promise<Reservation | null>;
    findByUserId(userId: string): Promise<Reservation[]>;
    deleteById(id: string): Promise<void>;
    clear(): Promise<void>;
}
