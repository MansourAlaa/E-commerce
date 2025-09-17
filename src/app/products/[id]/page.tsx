
import Addbtn from '@/app/_components/AddToCartButton/Addbtn';
import SingelProducts from '@/app/_components/SingelProducts/SingelProducts';
import getRelatedProduct from '@/detailsProductActions.ts/relatedProduct';
import Image from 'next/image';
import React from 'react'



export default async function productDetails({ params }: {params : Promise<{id : string}>}) {

    const {id} = await params ;

    const res = await fetch(`https://ecommerce.routemisr.com/api/v1/products/${id}`)
    const {data} = await res.json()
    console.log(data);
    
    if(!data) {
        return <h1>No Products Here</h1>
    }

    const RelatedProducts = await getRelatedProduct(data.category._id)

    type Product = {
      id: string;
      title: string;
      imageCover: string;
      price: number;
      ratingsAverage: number;
      category: {
        name: string;
        id: string;
      };
    };


  return <>
  
    <div className="container w-[80%] mx-auto my-20 lg:flex items-center gap-10 jucstify-center">
        <div className="w-full lg:w-1/4">
            <Image width={500} height={500} src={data.imageCover} alt="" />
        </div>
        <div className="w-full lg:w-3/4">
            <h1 className='font-bold text-2xl'>{data.title}</h1>
            <p className='text-neutral-500 my-3'>{data.description}</p>
            <p className='font-bold text-green-500'>{data.category.name}</p>
            <div className='flex justify-between mt-2 '>
                <span className='font-bold'>$ {data.price}</span>
                <span><i className='fas fa-star text-yellow-400'></i> {data.ratingsAverage}</span>
            </div>
            <Addbtn id = {id}/>

        </div>
    </div>
    

    <div className="container w-[90%] flex flex-wrap mx-auto my-10 ">
          {RelatedProducts.data.map((product: Product) => 
            <SingelProducts  key={product.id} product={product} />
          )}
    </div> 
  
  </>
}
