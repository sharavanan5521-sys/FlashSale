export type CreateReservationResponseDto = {
    id: string;
    productId: string;
    userId: string;
    status: string;
    expiresAt: string;
    createdAt: string;
    remainingStock: number;
};
