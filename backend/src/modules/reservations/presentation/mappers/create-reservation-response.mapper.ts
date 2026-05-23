import { CreateReservationResult } from '../../application/dto/create-reservation.result';
import { CreateReservationResponseDto } from '../dto/create-reservation-response.dto';

export function toCreateReservationResponse(
  result: CreateReservationResult,
): CreateReservationResponseDto {
  const { reservation, remainingStock } = result;

  return {
    id: reservation.id,
    productId: reservation.productId,
    userId: reservation.holderId,
    status: reservation.status,
    expiresAt: reservation.expiresAt.toISOString(),
    createdAt: reservation.createdAt.toISOString(),
    remainingStock,
  };
}
