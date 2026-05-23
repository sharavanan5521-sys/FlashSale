export type Product = {
  id: string;
  name: string;
  stock: number;
  price: number;
};

export type ReservationResponse = {
  id: string;
  productId: string;
  userId: string;
  status: string;
  expiresAt: string;
  createdAt: string;
  remainingStock: number;
};
