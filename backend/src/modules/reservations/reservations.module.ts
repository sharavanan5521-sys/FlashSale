import { Module } from '@nestjs/common';

import {
  PRODUCT_REPOSITORY,
  RESERVATION_REPOSITORY,
} from '../../common/tokens/repository.tokens';
import { InventoryModule } from '../inventory/inventory.module';
import { IProductRepository } from '../inventory/domain/ports/i-product.repository';
import { CreateReservationUseCase } from './application/use-cases/create-reservation.use-case';
import { IReservationRepository } from './domain/ports/i-reservation.repository';
import { InMemoryReservationRepository } from './infrastructure/persistence/in-memory-reservation.repository';
import { ReservationsController } from './presentation/controllers/reservations.controller';

@Module({
  imports: [InventoryModule],
  controllers: [ReservationsController],
  providers: [
    {
      provide: RESERVATION_REPOSITORY,
      useClass: InMemoryReservationRepository,
    },
    {
      provide: CreateReservationUseCase,
      useFactory: (
        productRepository: IProductRepository,
        reservationRepository: IReservationRepository,
      ) => new CreateReservationUseCase(productRepository, reservationRepository),
      inject: [PRODUCT_REPOSITORY, RESERVATION_REPOSITORY],
    },
  ],
})
export class ReservationsModule {}
