import React from 'react'
import  Image  from 'next/image';
import img from '../../public/images/error.svg'

export default function NotFound() {
  return <>
    <div className='w-full h-[90vh] flex items-center justify-center'>
        <Image src={img} alt='Error'/>
    </div>
  </>
}
