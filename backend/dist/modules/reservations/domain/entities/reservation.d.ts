import { ReservationStatus } from '../value-objects/reservation-status';
export type CreateReservationParams = {
    readonly id: string;
    readonly productId: string;
    readonly holderId: string;
    readonly productStock: number;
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
export declare class Reservation {
    readonly id: string;
    readonly productId: string;
    readonly holderId: string;
    readonly status: ReservationStatus;
    readonly expiresAt: Date;
    readonly createdAt: Date;
    private constructor();
    static create(params: CreateReservationParams): Reservation;
    static restore(props: ReservationProps): Reservation;
    isExpired(at?: Date): boolean;
}
export {};
