"use server"

import { checkoutSchemaType } from "@/schema/checkout.schema"
import getMyToken from "@/Utilities/getMyToken"


export default async function CashCheckout(cartId : string , values : checkoutSchemaType){
    const token = await getMyToken()
    if(!token) {
        throw new Error("Please login first")
    }

    const res = await fetch(`https://ecommerce.routemisr.com/api/v1/orders/${cartId}`, {
        method : "POST",
        headers: {
            token: token as string,
            "Content-Type": "application/json",
        },
        body : JSON.stringify({shippingAddress : values})
    })

    const payload = await res.json();

    return payload
}