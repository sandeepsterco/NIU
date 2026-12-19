"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import Image from "next/image";

interface ILogo{
  logo:string;
  alt:string;
}

export default function LogoSlider({data}:{data:ILogo[]}) {
  return (
    <Swiper
      className="hmplcmnt_logo"
      speed={2000}
      slidesPerView={1}
      spaceBetween={20}
      breakpoints={{
        575: { slidesPerView: 2, spaceBetween: 20 },
        767: { slidesPerView: 5, spaceBetween: 30 },
        1028: { slidesPerView: 6, spaceBetween: 36 },
        1920: { slidesPerView: 6, spaceBetween: 50 },
      }}
    >
      {data.map((logo, idx) => (
        <SwiperSlide key={idx}>
          <figure>
            <Image width={195} height={112} loading="lazy" src={logo.logo} alt={logo?.alt ? logo.alt : 'placement logo'} className="img-fluid w-100" />
          </figure>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}