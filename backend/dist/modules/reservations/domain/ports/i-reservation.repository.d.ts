import { Reservation } from '../entities/reservation';
export interface IReservationRepository {
    save(reservation: Reservation): Promise<void>;
    findById(id: string): Promise<Reservation | null>;
    findByUserId(userId: string): Promise<Reservation[]>;
    deleteById(id: string): Promise<void>;
}
