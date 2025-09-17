"use client"
import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css/bundle'; 
import { Autoplay } from "swiper/modules";
import Image from 'next/image';

type Category = {
  _id: string;
  name: string;
  image: string;
};

interface SecondSliderProps {
  cat: Category[];
}

export default function SecondSlider({ cat }: SecondSliderProps) {
  return (
    <>
    <div className="container w-[90%] mx-auto my-10">
      <h2 className="font-bold text-2xl mb-5">Shop Popular Category</h2>
      <Swiper
        spaceBetween={10}
        slidesPerView={2} // الافتراضي للموبايل
        modules={[Autoplay]}
        autoplay={{ delay: 2000 }}
        breakpoints={{
          640: { slidesPerView: 3 }, // شاشات sm
          768: { slidesPerView: 4 }, // شاشات md
          1024: { slidesPerView: 5 }, // شاشات lg
          1280: { slidesPerView: 7 }, // شاشات xl وما فوق
        }}
      >
        {cat.map((catItem: Category) => (
          <SwiperSlide
            key={catItem._id}
            className="cursor-pointer border p-3 rounded-lg shadow-lg hover:shadow-2xl hover:border-green-500"
          >
            <Image
              src={catItem.image}
              alt={catItem.name}
              className="h-[150px] w-full object-cover"
              width={500}
              height={500}
            />
            <h3 className="font-bold text-center mt-2 line-clamp-1">
              {catItem.name}
            </h3>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>

    </>
  );
}
