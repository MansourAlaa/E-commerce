"use client"
import React, { useEffect, useState } from 'react'
import { getUserOrders } from '../_components/OrdersActions/GetUserOrders'

type ProductInCart = {
  _id: string;
  title: string;
  imageCover: string;
};

type CartItem = {
  count: number;
  price: number;
  product: string | ProductInCart;
};


type Order = {
  _id: string;
  totalOrderPrice: number;
  isPaid: boolean;
  isDelivered: boolean;
  createdAt: string;
  cartItems: CartItem[];
};

export default function AllOrderspage(): React.ReactElement {
  const [list, setList] = useState<Order[]>([]);

  useEffect((): void => {
    GetOrdersData();
  }, []);

  async function GetOrdersData(): Promise<void> {
    const res: Order[] = await getUserOrders();
    setList(res);
  }

  return (
    <div className="container w-[80%] mx-auto my-10">
      <h1 className="text-2xl font-bold mb-5 text-center">My Orders</h1>
      <table className="w-full border border-gray-300 text-left">
        <thead>
          <tr className="bg-gray-100">
            <th className="p-2 border">Order ID</th>
            <th className="p-2 border">Date</th>
            <th className="p-2 border">Total Price</th>
            <th className="p-2 border">Paid</th>
            <th className="p-2 border">Delivered</th>
            <th className="p-2 border">Items</th>
          </tr>
        </thead>
        <tbody>
          {list.map((order: Order) => (
            <tr key={order._id} className="hover:bg-gray-50">
              <td className="p-2 border">{order._id}</td>
              <td className="p-2 border">
                {new Date(order.createdAt).toLocaleDateString()}
              </td>
              <td className="p-2 border">{order.totalOrderPrice} EGP</td>
              <td className="p-2 border">
                {order.isPaid ? "✅ Yes" : "❌ No"}
              </td>
              <td className="p-2 border">
                {order.isDelivered ? "✅ Yes" : "❌ No"}
              </td>
              <td className="p-2 border w-full xl:w-1/2">
                {order.cartItems.map((item: CartItem, idx: number) => (
                  <div key={idx}>
                    {item.count} ×{" "}
                    {typeof item.product === "string"
                      ? item.product
                      : item.product.title}{" "}
                    ({item.price} EGP)
                  </div>
                ))}
              </td>

            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
