"use client";

import type { ReactNode } from "react";
import { Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

export interface Accreditation {
  logo: string;
  alt: string;
  title: ReactNode;
}

export default function AccreditationSlider({ items }: { items: Accreditation[] }) {
  const canSlide = items.length > 2;

  return (
    <Swiper
      modules={[Autoplay]}
      slidesPerView={2}
      spaceBetween={20}
      loop={canSlide}
      speed={800}
      autoplay={canSlide ? { delay: 3000, disableOnInteraction: false, pauseOnMouseEnter: true } : false}
    >
      {items.map((item, index) => (
        <SwiperSlide key={`${item.logo}-${index}`}>
          <figure>
            <img src={item.logo} alt={item.alt} className="img-fluid" />
          </figure>
          <p>{item.title}</p>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}