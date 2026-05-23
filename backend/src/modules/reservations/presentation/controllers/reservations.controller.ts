import {
  BadRequestException,
  Body,
  Controller,
  NotFoundException,
  Post,
} from '@nestjs/common';

import { ProductNotFound } from '../../../inventory/domain/exceptions/product-not-found.error';
import { CreateReservationUseCase } from '../../application/use-cases/create-reservation.use-case';
import { OutOfStock } from '../../domain/exceptions/out-of-stock.error';
import { CreateReservationRequestDto } from '../dto/create-reservation-request.dto';
import { toCreateReservationResponse } from '../mappers/create-reservation-response.mapper';

@Controller('reservations')
export class ReservationsController {
  constructor(private readonly createReservationUseCase: CreateReservationUseCase) {}

  @Post()
  async create(@Body() body: CreateReservationRequestDto) {
    try {
      const result = await this.createReservationUseCase.execute({
        productId: body.productId,
        userId: body.userId,
      });

      return toCreateReservationResponse(result);
    } catch (error) {
      if (error instanceof OutOfStock) {
        throw new BadRequestException(error.message);
      }

      if (error instanceof ProductNotFound) {
        throw new NotFoundException(error.message);
      }

      throw error;
    }
  }
}
