"use client"
import getUserCart from "@/app/_components/CartActions/getUserCart";
import { createContext, useEffect, useState, Dispatch, SetStateAction } from "react";

export interface CartContextType {
  numberOfCartItem: number;
  setnumberOfCartItem: Dispatch<SetStateAction<number>>;
}

export const CartContext = createContext<CartContextType | undefined>(undefined);

export default function CartContextProvider({ children }: { children: React.ReactNode }) {
  const [numberOfCartItem, setnumberOfCartItem] = useState(0);

  async function getLoggedUserCart() {
    try {
      const res = await getUserCart();
      if (res.status === "success") {
        let sum = 0;
        res.data.products.forEach((product: { count: number }) => {
          sum += product.count;
        });

        setnumberOfCartItem(sum);
      }
    } catch (err) {
      console.error(err);
    }
  }

  useEffect(() => {
    getLoggedUserCart();
  }, []);

  return (
    <CartContext.Provider value={{ numberOfCartItem, setnumberOfCartItem }}>
      {children}
    </CartContext.Provider>
  );
}
