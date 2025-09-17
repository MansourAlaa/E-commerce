"use server"

import getMyToken from "@/Utilities/getMyToken"

export default async function getWishList() {
    const token = await getMyToken()
    if(!token) throw new Error("login first")

    const res = await fetch(`https://ecommerce.routemisr.com/api/v1/wishlist` , {
        method : "GET",
        headers: {
            token: token as string,
            "Content-Type": "application/json",
        },
    })

    const payload = await res.json()

    return payload
}