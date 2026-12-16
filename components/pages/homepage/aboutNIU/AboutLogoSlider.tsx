"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

const logos = [1, 2, 1, 3, 4].map((n) => `/images/homepage/about-niu/why-shose-logo${n}.webp`);
// Repeated so there are enough slides to loop when 5 are visible
const slides = [...logos, ...logos];

export default function AboutLogoSlider() {
  return (
    <Swiper
      className="hmabt_logo"
      modules={[Autoplay]}
      loop
      speed={2000}
      autoplay={{ delay: 3000, disableOnInteraction: false }}
      slidesPerView={1}
      spaceBetween={20}
      breakpoints={{
        575: { slidesPerView: 2, spaceBetween: 30 },
        767: { slidesPerView: 3, spaceBetween: 44 },
        1028: { slidesPerView: 5, spaceBetween: 39 },
        1920: { slidesPerView: 5, spaceBetween: 66 },
      }}
    >
      {slides.map((logo, index) => (
        <SwiperSlide key={index}>
          <figure>
            <img src={logo} alt="partner logo" className="img-fluid w-100" />
          </figure>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}