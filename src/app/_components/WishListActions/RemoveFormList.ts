"use server"

import getMyToken from "@/Utilities/getMyToken"


export default async function RemoveFromWishList(id : string) {
    const token = await getMyToken()
    if(!token) throw new Error("Login first")

    const res = await fetch(`https://ecommerce.routemisr.com/api/v1/wishlist/${id}` , {
        method : "DELETE",
        headers: {
            token: token as string,
            "Content-Type": "application/json",
        },
    })

    const payload = await res.json()
    return payload
}