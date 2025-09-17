"use client"
import React, { useEffect, useState } from 'react'
import { toast } from 'sonner'
import getWishList from '../_components/WishListActions/getLoggedUserWishList'
import RemoveFromWishList from '../_components/WishListActions/RemoveFormList'
import Addbtn from '../_components/AddToCartButton/Addbtn'
import Image from 'next/image'







const LOCAL_KEY = "wishlistIds_v1";

function safeParse(raw: string | null): string[] {
  try {
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveLocalWishlist(ids: string[]) {
  localStorage.setItem(LOCAL_KEY, JSON.stringify(ids));
  window.dispatchEvent(new CustomEvent("wishlist:changed", { detail: ids }));
}




export default function WishListPage() {



  useEffect(() => {
    setWishlist(safeParse(localStorage.getItem(LOCAL_KEY)));
  }, []);


  const [Products, setProducts] = useState([])

  const [isLoading, setisLoading] = useState(true)
  
  const [RemoveFromList, setRemoveFromList] = useState(false)

 const [wishlist, setWishlist] = useState<string[]>([]);

 

  async function getUserWishListPayload() {
    try{
      const res = await getWishList()
      if(res.status === "success"){
        console.log(res); 
        setProducts(res.data)
        setisLoading(false)
      }
    }catch(err){
      console.log(err);
      setisLoading(false)
    }
    
  }

  useEffect(()=> {
    getUserWishListPayload()
  },[])
    type item = {
      id: string;
    };

  async function DeleteProductFromWishLest(id: string) {
    setRemoveFromList(true);
    const res = await RemoveFromWishList(id);
    if (res.status === "success") {
      // احذف العنصر محلياً بدل ما تعيد تحميل كل الـ list
      setProducts((prev) => prev.filter((item : item) => item.id !== id));

      toast.success("Product Deleted Successfully", {
        position: "top-center",
        duration: 2000,
      });

      setRemoveFromList(false);

      const updated = wishlist.filter((item) => item !== id);
      setWishlist(updated);
      saveLocalWishlist(updated);
    } else {
      toast.error("Can’t Delete this Product Now", {
        position: "top-center",
        duration: 2000,
      });
      setRemoveFromList(false);
    }
  }






  if(isLoading) {
  
    return <div className='w-full h-[80vh] flex items-center justify-center'>
        <span className="loader"></span>
    </div>
  }else {

    type Product = {
      id: string;
      title: string;
      imageCover: string;
      price: number;
    };
    


  return <>

      
      {Products?.length > 0 ? <>
      <div className='w-2/3 mx-auto my-20'>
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
                <th scope="col" className="pe-6 py-3">
                  Remove From List
                </th>
                <th scope="col" className="ps-17 py-3">
                  Add To Cart
                </th>
              </tr>
            </thead>
            <tbody>
              {Products.map((product: Product, index) => (
                <tr
                  key={product.id || index}
                  className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200 hover:bg-gray-50 dark:hover:bg-gray-600"
                >
                  <td className="p-4">
                    <Image
                      src={product.imageCover}
                      className="w-16 md:w-32 max-w-full max-h-full"
                      alt={product.title}
                      width={500}
                      height={500}
                    />
                  </td>
                  <td className="px-6 py-4 font-semibold text-gray-900 dark:text-white">
                    {product.title}
                  </td>
                  <td className=" px-6 py-4">
                    <button
                      disabled={RemoveFromList}
                      onClick={() => DeleteProductFromWishLest(product.id)}
                      className="disabled:text-red-800 font-bold cursor-pointer text-red-600 dark:text-red-500 hover:underline"
                    >
                      Remove
                    </button>
                  </td>
                  <td className='px-5 py-4'>
                    
                    <Addbtn id = {product.id}/>
                  </td>
                </tr>
              ))}
            </tbody>


          </table>
        </div>
            
         </div>
        </> : <>
          <h1 className='text-center text-3xl text-red-600 my-40 capitalize font-semibold'>No products added yet...!</h1>
         
        </>
      }



  
  </>
  }
}