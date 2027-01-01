"use client";

import { type ReactNode } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";

export type LaboratorySlide = {
  image: string;
  imagealt: string;
  title: ReactNode;
};

type LaboratorySliderProps = {
  slides: LaboratorySlide[];
  className?: string;
  delay?: number;
};

export default function LaboratorySlider({
  slides,
  className = "laboratory_slider",
  delay = 3000,
}: LaboratorySliderProps) {
  const hasMultiple = slides.length > 1;

  return (
    <Swiper
      className={className}
      modules={[Autoplay]}
      loop={hasMultiple}
      speed={2000}
      slidesPerView={1}
      spaceBetween={20}
      autoplay={hasMultiple ? { delay, disableOnInteraction: false } : false}
      breakpoints={{
        575: { slidesPerView: 1.5, spaceBetween: 2 },
        767: { slidesPerView: 2.5, spaceBetween: 2 },
        1028: { slidesPerView: 3.4, spaceBetween: 2 },
      }}
    >
      {slides.map((slide, index) => (
        <SwiperSlide key={`${slide.image}-${index}`}>
          <figure>
            <img src={slide.image} alt={slide.imagealt || "slider image"} className="img-fluid w-100" loading="lazy" />
            {slide.title && <p>{slide.title}</p>}
          </figure>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}