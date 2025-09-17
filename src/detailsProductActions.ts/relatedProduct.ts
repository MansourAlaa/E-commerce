"use server";

export default async function getRelatedProduct (id : string) {


    const res = await fetch(`https://ecommerce.routemisr.com/api/v1/products?category[in]=${id}` , {
        method : "GET"
    })

    const payload = await res.json()

    return payload
}