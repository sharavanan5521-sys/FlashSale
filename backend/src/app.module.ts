import { Module } from '@nestjs/common';

import { InventoryModule } from './modules/inventory/inventory.module';
import { ReservationsModule } from './modules/reservations/reservations.module';

@Module({
  imports: [InventoryModule, ReservationsModule],
})
export class AppModule {}
