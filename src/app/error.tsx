"use client"
import React from 'react'
import  Image  from 'next/image';
import img from '../../public/images/error.svg'

export default function error() {
  return <>
    <div className='w-full h-[90vh] flex items-center justify-center'>
        <Image src={img} alt='Error'/>
    </div>
  </>
}
