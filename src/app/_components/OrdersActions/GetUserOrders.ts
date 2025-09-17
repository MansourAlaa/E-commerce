"use server";

import getMyToken from "@/Utilities/getMyToken";
import { jwtDecode } from "jwt-decode";
 

type TokenPayload = {
  id: string;
  email?: string;
  exp?: number;
};

type CartItem = {
  product: string;
  count: number;
  price: number;
};

export type Order = {
  _id: string;
  totalOrderPrice: number;
  isPaid: boolean;
  isDelivered: boolean;
  createdAt: string;
  cartItems: CartItem[];
};

export async function getUserOrders(): Promise<Order[]> {
  const token = (await getMyToken()) as string | null;
  if (!token) throw new Error("Please login first");

  const decoded = jwtDecode<TokenPayload>(token);
  
  const userId = decoded?.id;
  if (!userId) throw new Error("Invalid token: user id missing");

  const res = await fetch(
    `https://ecommerce.routemisr.com/api/v1/orders/user/${userId}`,
    {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    }
  );

  if (!res.ok) {
    const errorData: { message?: string } = await res.json().catch(() => ({}));
    throw new Error(errorData.message || "Failed to fetch user orders");
  }

  const data: Order[] = await res.json();
  return data;
}
