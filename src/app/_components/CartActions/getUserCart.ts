"use server"
import getMyToken from "@/Utilities/getMyToken"




export default async function getUserCart() {

  try{
      const token = await getMyToken()
    if(!token) {
        throw new Error("Please login to be able add products")
    }

    const res = fetch(`https://ecommerce.routemisr.com/api/v1/cart` , {
        method : "GET" , 
        headers: {
            token: token as string,
            "Content-Type": "application/json",
        },
    })

    const payload =  (await res).json()

    return payload
  }
  catch(err) {
    return err
  }
}