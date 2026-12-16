"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

const logos = [1, 2, 3, 4, 5, 6].map((n) => `/images/homepage/placements/placment-hmlogo${n}.webp`);

export default function LogoSlider() {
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
      {logos.map((logo) => (
        <SwiperSlide key={logo}>
          <figure>
            <img src={logo} alt="placement logo" className="img-fluid w-100" />
          </figure>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}