import Image from 'next/image';
import React from 'react'

type Category = {
  _id: string;
  name: string;
  image: string;
};

export default async function categoriespage() {
  const res = await fetch(`https://ecommerce.routemisr.com/api/v1/categories`);
  const {data}: { data: Category[] } = await res.json();
  


  return <>
      <div className="container w-[90%] mx-auto my-20">
      <h2 className='font-bold text-2xl mb-5'>All Categories</h2>
      <div className="grid grid-cols-2 lg:grid-cols-6 gap-5">
        {data.map((cat: Category) => <div key={cat._id} className="border p-3 rounded-lg shadow-lg hover:shadow-2xl hover:border-green-500 cursor-pointer">
          <Image width={500} height={500} src={cat.image} alt={cat.name} className="h-[150px] w-full object-cover"/>
          <h3 className='font-bold text-center mt-2'>{cat.name}</h3>
        </div>)
        }
      </div>
    </div>
    
  
  </>
}
