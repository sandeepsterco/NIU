"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

const logos = [1, 2, 1, 3, 4].map((n) => `/images/homepage/why-choose/why-shose-logo${n}.webp`);

export default function WhyLogoSlider() {
  return (
    <Swiper
      className="hmwhychose_logo"
      modules={[Autoplay]}
      loop
      speed={2000}
      autoplay={{ delay: 3000, disableOnInteraction: false }}
      observer
      observeParents
      slidesPerView={1}
      spaceBetween={20}
      breakpoints={{
        575: { slidesPerView: 2, spaceBetween: 20 },
        767: { slidesPerView: 3, spaceBetween: 30 },
        1028: { slidesPerView: 3, spaceBetween: 40 },
        1920: { slidesPerView: 4, spaceBetween: 58 },
      }}
    >
      {logos.map((logo, index) => (
        <SwiperSlide key={index}>
          <figure>
            <img src={logo} alt="partner logo" className="img-fluid w-100" />
          </figure>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}