import { API_BASE_URL } from '@/constants/api';
import type { Product, ReservationResponse } from '@/types/product';

export async function fetchProducts(): Promise<Product[]> {
  const response = await fetch(`${API_BASE_URL}/products`);

  if (!response.ok) {
    throw new Error('Failed to load products');
  }

  return response.json();
}

export async function createReservation(
  productId: string,
  userId: string,
): Promise<ReservationResponse> {
  const response = await fetch(`${API_BASE_URL}/reservations`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ productId, userId }),
  });

  const body = await response.json().catch(() => ({}));

  if (!response.ok) {
    const message =
      typeof body.message === 'string'
        ? body.message
        : Array.isArray(body.message)
          ? body.message.join(', ')
          : 'Reservation failed';
    throw new Error(message);
  }

  return body;
}
