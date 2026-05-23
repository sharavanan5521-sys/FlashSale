import { CreateReservationUseCase } from '../../application/use-cases/create-reservation.use-case';
import { CreateReservationRequestDto } from '../dto/create-reservation-request.dto';
export declare class ReservationsController {
    private readonly createReservationUseCase;
    constructor(createReservationUseCase: CreateReservationUseCase);
    create(body: CreateReservationRequestDto): Promise<import("../dto/create-reservation-response.dto").CreateReservationResponseDto>;
}
