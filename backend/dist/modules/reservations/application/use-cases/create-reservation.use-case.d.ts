import { IProductRepository } from '../../../inventory/domain/ports/i-product.repository';
import { IReservationRepository } from '../../domain/ports/i-reservation.repository';
import { CreateReservationCommand } from '../dto/create-reservation.command';
import { CreateReservationResult } from '../dto/create-reservation.result';
export declare class CreateReservationUseCase {
    private readonly productRepository;
    private readonly reservationRepository;
    constructor(productRepository: IProductRepository, reservationRepository: IReservationRepository);
    execute(command: CreateReservationCommand): Promise<CreateReservationResult>;
}
