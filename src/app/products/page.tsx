import getProducts from '@/api/products.api'
import React from 'react'
import ProductsList from '../_components/productsList/ProductsList';



export default async function Productpage() {

  const data = await getProducts();


  return (
    <>
      <div className="container w-[90%] mx-auto my-10 ">
        <ProductsList products={data} />
      </div>
    </>
  );
}
