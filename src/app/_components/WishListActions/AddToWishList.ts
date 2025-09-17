"use server"

import getMyToken from "@/Utilities/getMyToken"


export default async function AddToList(id : string) {
    const token = await getMyToken()
    if(!token) throw new Error("Login first")

    const res = await fetch(`https://ecommerce.routemisr.com/api/v1/wishlist` , {
        method : "POST",
        headers: {
            token: token as string,
            "Content-Type": "application/json",
        },
        body : JSON.stringify({productId : id})
    })

    const payload = await res.json()
    return payload
}