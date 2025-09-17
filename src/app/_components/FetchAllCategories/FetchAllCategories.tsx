import React from 'react'
import SecondSlider from '../SecondSlider/SecondSlider';

export default async function FetchAllCategories() {

    const res = await fetch(`https://ecommerce.routemisr.com/api/v1/categories`);
    const {data} = await res.json();

  return <>
  
    <SecondSlider cat={await data}/>

  </>
}
