import { randomUUID } from 'node:crypto';

import { IProductRepository } from '../../../inventory/domain/ports/i-product.repository';
import { ProductNotFound } from '../../../inventory/domain/exceptions/product-not-found.error';
import { Reservation } from '../../domain/entities/reservation';
import { IReservationRepository } from '../../domain/ports/i-reservation.repository';
import { CreateReservationCommand } from '../dto/create-reservation.command';
import { CreateReservationResult } from '../dto/create-reservation.result';

export class CreateReservationUseCase {
  constructor(
    private readonly productRepository: IProductRepository,
    private readonly reservationRepository: IReservationRepository,
  ) {}

  async execute(command: CreateReservationCommand): Promise<CreateReservationResult> {
    const product = await this.productRepository.findById(command.productId);

    if (!product) {
      throw new ProductNotFound(command.productId);
    }

    const reservation = Reservation.create({
      id: randomUUID(),
      productId: command.productId,
      holderId: command.userId,
      productStock: product.stock,
    });

    await this.reservationRepository.save(reservation);

    const remainingStock = await this.productRepository.decrementStock(command.productId);

    return {
      reservation,
      remainingStock,
    };
  }
}
