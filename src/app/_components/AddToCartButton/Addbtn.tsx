"use client"
import { Button } from '@/components/ui/button'
import React, { useContext } from 'react'
import AddToCart from '../CartActions/addToCart.api'
import { toast } from 'sonner'
import { CartContext } from '@/context/CartContext'

export default function Addbtn({id} : {id : string}) {

    const context = useContext(CartContext)
    
    if(!context) throw new Error("Not Exist")

    const {setnumberOfCartItem ,numberOfCartItem} = context

    async function addProduct (id : string){
        const res = await AddToCart(id)
        console.log(res);
        if(res.status === "success") {
            toast.success("Product added successflly" , {position : "top-center" , duration : 2000})
          setnumberOfCartItem(numberOfCartItem + 1)
        }else{
            toast.error(res.message , {position : "top-center" , duration : 2000})
        }
        
    }

  return <>
    <Button onClick={()=> addProduct(id)} className="cursor-pointer w-full bg-green-600 hover:bg-green-700">Add to cart</Button>
  </>
}
