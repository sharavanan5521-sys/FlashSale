import { Reservation } from '../../domain/entities/reservation';
export type CreateReservationResult = {
    readonly reservation: Reservation;
    readonly remainingStock: number;
};
