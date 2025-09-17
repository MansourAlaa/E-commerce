import Link from "next/link"
import React from 'react'
import  Image  from 'next/image';
import Addbtn from "../AddToCartButton/Addbtn";
import WishListbtn from "../AddToWishListbtn/WishListbtn";

interface Product {
  id: string | number;
  imageCover: string;
  title: string;
  price: number;
  ratingsAverage: number;
  category: {
    name: string;
  };
}

export default function SingelProducts({ product }: { product: Product }) {
  return <>
    <div className='w-full md:w-1/2 lg:w-1/3 xl:w-1/4 2xl:w-1/5'>
    
      <div className="p-3">
        <div className="border p-3 rounded hover:shadow-lg cursor-pointer">
          <WishListbtn id={String(product.id)}/>
          <Link href={`/products/${product.id}`}>
            <div className='h-full flex flex-col'>
              <Image src={product.imageCover} alt={product.title} width={500} height={500} className='w-full h-48 object-contain mb-3 rounded' />
              <h3 className='text-lg font-bold mb-2 text-green-500'>{product.category.name}</h3>
              <p className='text-gray-600 mb-2 line-clamp-1'>{product.title}</p>
              <div className='mt-auto flex justify-between items-center'>
                <span className='font-bold'>{product.price} EGP</span>
                <span>{product.ratingsAverage}<i className='fas fa-star text-yellow-500 ml-2'></i></span>
              </div>
            </div>

          </Link>
          
          <Addbtn id={String(product.id)}/>
        </div>
      </div>
    </div>
  </>
}
