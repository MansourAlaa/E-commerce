"use client"
import React, { useContext, useEffect, useState } from 'react'
import getUserCart from '../_components/CartActions/getUserCart'
import DeleteProduct from '../_components/CartActions/DeleteProduct'
import { toast } from 'sonner'
import UpdateQuantity from '../_components/CartActions/UpdateCartQuantity'
import { Button } from '@/components/ui/button';
import ClearData from '../_components/CartActions/ClearCart'
import { CartContext } from '@/context/CartContext'
import { CartProduct } from '@/types/cart.type'
import Link from 'next/link'
import Image from 'next/image'

export default function Cartpage() {

  const context = useContext(CartContext)
      
  if(!context) throw new Error("Not Exist")
  
  const {setnumberOfCartItem } = context

  const [Products, setProducts] = useState([])

  const [isLoading, setisLoading] = useState(true)

  const [totalCartPrice, settotalCartPrice] = useState(0)
  
  const [removeDesiabled, setremoveDesiabled] = useState(false)

  const [isUpdate, setisUpdate] = useState(false)
  
  const [itemId, setitemId] = useState("")

  const [isClearLoading, setisClearLoading] = useState(false)


  const [cartId, setcartId] = useState("")

  async function getUserCartPayload() {
    try{
      const res = await getUserCart()
      if(res.status === "success"){
        setProducts(res.data.products)
        setisLoading(false)
        settotalCartPrice(res.data.totalCartPrice)
        setcartId(res.cartId)
      }
    }catch(err){
      console.log(err);
      setisLoading(false)
    }
    
  }

  useEffect(()=> {
    getUserCartPayload()
  },[])

  async function DeleteProductFromCart(id : string) {
    setremoveDesiabled(true)
    const res = await DeleteProduct(id)
    if(res.status === "success") {
      setProducts(res.data.products)
      toast.success("Product Deleted Successflly" , {position : "top-center" , duration : 2000})
      setremoveDesiabled(false)
      let sum = 0;
      res.data.products.forEach((item : CartProduct) => {
        sum += item.count
      });
      setnumberOfCartItem(sum)
      settotalCartPrice(res.data.totalCartPrice)
    }else {
      toast.error("Can’t Delete this Product Now" , {position : "top-center" , duration : 2000})
      setremoveDesiabled(false)
    }
    
  }

  async function UpdateCartQuantity(id : string , count : string) {
    setitemId(id)
    setisUpdate(true)
    const res = await UpdateQuantity(id , count)
    if(res.status === "success") {
      setProducts(res.data.products)
      toast.success("Quantity updated successfully" , {position : "top-center", duration : 2000})
      setisUpdate(false)
      let sum = 0;
      res.data.products.forEach((item : CartProduct) => {
        sum += item.count
      });
      setnumberOfCartItem(sum)
      settotalCartPrice(res.data.totalCartPrice)
    }
    else{
      toast.error("Can’t update quantity now" , {position : "top-center", duration : 2000})
      setisUpdate(false)
    }
    
  }

  async function ClearCart() {
    setisClearLoading(true)
    const res = await ClearData()
    
    if(res.message === "success"){
      
      setProducts([])
      toast.success("Cart Cleared Successfully" , {position : "top-center" , duration : 2000})
      setisClearLoading(false)
      setnumberOfCartItem(0)
    }else{
      toast.error("Can’t Clear Cart Now" , {position : "top-center" , duration : 2000})
      setisClearLoading(false)
    }
  }

  if(isLoading) {
  
    return <div className='w-full h-[80vh] flex items-center justify-center'>
        <span className="loader"></span>
    </div>
  }else {

  

  return <>

      
      {Products?.length > 0 ? <>
      <div className='w-2/3 mx-auto my-20'>
        <div className='flex justify-end'><Button disabled = {isClearLoading} onClick={()=>ClearCart()} className='cursor-pointer disabled:cursor-not-allowed my-4 bg-red-600 font-bold hover:bg-red-700'>Clear Cart</Button></div>
        <h1 className='text-center text-2xl font-bold text-green-600 my-3'>Totale Price : {totalCartPrice} EGP</h1>
        <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
          <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
            <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
              <tr>
                <th scope="col" className="px-16 py-3">
                  Image
                </th>
                <th scope="col" className="px-6 py-3">
                  Product
                </th>
                <th scope="col" className="px-6 py-3">
                  Qty
                </th>
                <th scope="col" className="px-6 py-3">
                  Price
                </th>
                <th scope="col" className="px-6 py-3">
                  Action
                </th>
              </tr>
            </thead>
            <tbody>
              {Products.map((product: CartProduct) => (
                <tr
                  key={product._id}
                  className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200 hover:bg-gray-50 dark:hover:bg-gray-600"
                >
                  <td className="p-4">
                    <Image src={product.product.imageCover} className="w-16 md:w-32 max-w-full max-h-full" alt="Apple Watch" width={500} height={500}/>
                  </td>
                  <td className="px-6 py-4 font-semibold text-gray-900 dark:text-white">
                    {product.product.title}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <button
                        disabled={isUpdate}
                        onClick={() => UpdateCartQuantity(product.product.id, `${product.count - 1}`)}
                        className="cursor-pointer inline-flex items-center justify-center p-1 me-3 text-sm font-medium h-6 w-6 text-gray-500 bg-white border disabled:cursor-wait border-gray-300 rounded-full focus:outline-none hover:bg-gray-100 focus:ring-4 focus:ring-gray-200 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-600 dark:hover:bg-gray-700 dark:hover:border-gray-600 dark:focus:ring-gray-700"
                        type="button"
                      >
                        <span className="sr-only">Quantity button</span>
                        <svg className="w-3 h-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 18 2">
                          <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M1 1h16" />
                        </svg>
                      </button>
                      <div>
                        {product.product.id === itemId ? (
                          isUpdate ? <i className="fas fa-spinner fa-spin"></i> : <span>{product.count}</span>
                        ) : (
                          <span>{product.count}</span>
                        )}
                      </div>
                      <button
                        disabled={isUpdate}
                        onClick={() => UpdateCartQuantity(product.product.id, `${product.count + 1}`)}
                        className="cursor-pointer inline-flex items-center justify-center h-6 w-6 p-1 ms-3 text-sm font-medium text-gray-500 bg-white border disabled:cursor-wait border-gray-300 rounded-full focus:outline-none hover:bg-gray-100 focus:ring-4 focus:ring-gray-200 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-600 dark:hover:bg-gray-700 dark:hover:border-gray-600 dark:focus:ring-gray-700"
                        type="button"
                      >
                        <span className="sr-only">Quantity button</span>
                        <svg className="w-3 h-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 18 18">
                          <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 1v16M1 9h16" />
                        </svg>
                      </button>
                    </div>
                  </td>
                  <td className="px-2 py-4 font-bold text-gray-900 dark:text-white">
                    {product.price * product.count} EGP
                  </td>
                  <td className="px-6 py-4">
                    <button
                      disabled={removeDesiabled}
                      onClick={() => DeleteProductFromCart(product.product.id)}
                      className="disabled:text-red-800 font-bold cursor-pointer text-red-600 dark:text-red-500 hover:underline"
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>

          </table>
        </div>
            <div className='flex items-center justify-between gap-5 my-4'>
              <Link href={`/checkout/${cartId}`} className='w-1/2'><Button className='bg-green-500 hover:bg-green-600 w-full p-6 cursor-pointer text-white font-bold'>Pay Online</Button></Link>
              <Link href={`/checkout/cash/${cartId}`} className='w-1/2'><Button className='bg-blue-500 hover:bg-blue-600 w-full p-6 cursor-pointer text-white font-bold'>Pay Cash</Button></Link>
              
            </div>
         </div>
        </> : <>
        <div className='w-full flex flex-col items-center my-32 gap-5'>
          <h1 className='text-center text-3xl text-red-600 capitalize font-semibold'>No products added yet...!</h1>
          <Link href="/" className=''><Button className='bg-green-500 hover:bg-green-600 cursor-pointer text-xl p-6'>Add Products</Button></Link>
        </div>
        
        </>
        
        
        }



  
  </>
  }
}
