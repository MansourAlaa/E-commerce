import getMyToken from "@/Utilities/getMyToken";
import { checkoutSchemaType } from "../schema/checkout.schema"; 

export default async function onlineCheckout(
  cartId: string,
  values: checkoutSchemaType
) {
  const token = await getMyToken();
  if (!token) {
    throw new Error("Please login first");
  }

  const URL = process.env.NEXT_PUBLIC_URL!;
  if (!URL) {
    throw new Error("NEXT_URL is not defined in environment variables");
  }

  const res = await fetch(`https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${cartId}?url=${URL}`, {
    method: "POST",
    headers: {
        token: token as string,
        "Content-Type": "application/json",
    },
    body: JSON.stringify(values),
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.message || "Failed to start online checkout");
  }

  return res.json();
}
