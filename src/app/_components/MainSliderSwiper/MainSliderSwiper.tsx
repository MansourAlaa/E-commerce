"use client"
import React from 'react'
import Image from "next/image";
import img1 from "../../../../public/images/slider-image-3.jpeg"
import img2 from "../../../../public/images/slider-image-1.jpeg"
import img3 from "../../../../public/images/slider-image-2.jpeg"
import img4 from "../../../../public/images/slider-image-1.jpeg"
import img5 from "../../../../public/images/slider-2.jpeg"
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css/bundle'; 
import { Autoplay } from "swiper/modules";

export default function MainSliderSwiper() {


  return <>
    <div className="container w-[90%] mx-auto flex flex-col lg:flex-row my-10">
      {/* السلايدر */}
      <div className="w-full lg:w-3/4">
        <Swiper
          spaceBetween={0}
          slidesPerView={1}
          modules={[Autoplay]}
          autoplay={{ delay: 2000 }}
        >
          <SwiperSlide>
            <Image src={img1} alt="" className="h-[200px] sm:h-[300px] lg:h-[400px] w-full object-cover" />
          </SwiperSlide>
          <SwiperSlide>
            <Image src={img4} alt="" className="h-[200px] sm:h-[300px] lg:h-[400px] w-full object-cover" />
          </SwiperSlide>
          <SwiperSlide>
            <Image src={img5} alt="" className="h-[200px] sm:h-[300px] lg:h-[400px] w-full object-cover" />
          </SwiperSlide>
        </Swiper>
      </div>

      {/* الصور الجانبية */}
      <div className="w-full flex flex-row lg:flex-col lg:w-1/4">
        <Image src={img2} alt="" className="h-[150px] sm:h-[200px] w-1/2 lg:w-full object-cover rounded" />
        <Image src={img3} alt="" className="h-[150px] sm:h-[200px] w-1/2 lg:w-full object-cover rounded" />
      </div>
    </div>

  
  
  </>
}
