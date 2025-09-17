import Image from 'next/image';
import React from 'react'

interface Brand {
  _id: string;
  name: string;
  image: string;
}

export default async function Brandspage() {
  const res = await fetch(`https://ecommerce.routemisr.com/api/v1/brands`);
  const {data}: { data: Brand[] } = await res.json();
  return <>
    <div className="container w-[90%] mx-auto my-20">
      <h2 className='font-bold text-2xl mb-5'>All Brands</h2>
      <div className="grid grid-cols-2 lg:grid-cols-6 gap-5">
        {data.map((brand: Brand) => <div key={brand._id} className="border p-3 rounded-lg shadow-lg hover:shadow-2xl hover:border-green-500 cursor-pointer">
          <Image width={500} height={500} src={brand.image} alt={brand.name} className="h-[150px] w-full object-cover"/>
          <h3 className='font-bold text-center mt-2'>{brand.name}</h3>
        </div>)}
      </div>
    </div>
  </>
}
