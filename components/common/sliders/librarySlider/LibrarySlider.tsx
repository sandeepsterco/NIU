"use client";

import { useId, type Ref } from "react";
import { Swiper, SwiperSlide, type SwiperRef } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import useFancybox from "@/hooks/useFancybox";

import "swiper/css";

export type LibrarySlide = {
  image: string;
  imagealt: string;
  video?: string;
};

type LibrarySliderProps = {
  slides: LibrarySlide[];
  className?: string;
  delay?: number;
};

export default function LibrarySlider({
  slides,
  className = "acadmic_lib_slider",
  delay = 3000,
}: LibrarySliderProps) {
  const paginationClass = `pagination-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const ref = useFancybox<HTMLElement>();
  const hasMultiple = slides.length > 1;

  return (
    <Swiper
      ref={ref as Ref<SwiperRef>}
      className={className}
      modules={[Autoplay, Pagination]}
      loop={hasMultiple}
      speed={2000}
      slidesPerView={1}
      autoplay={hasMultiple ? { delay, disableOnInteraction: false } : false}
      pagination={{
        el: `.${paginationClass}`,
        clickable: true,
        renderBullet: (_index, bulletClass) => `
          <span class="${bulletClass}">
            <span class="active-icon-box">
              <svg class="play-arrow" viewBox="0 0 24 24">
                <path fill="currentColor" d="M8 5v14l11-7z"/>
              </svg>
            </span>
          </span>
        `,
      }}
    >
      {slides.map((slide, index) => (
        <SwiperSlide key={`${slide.image}-${index}`}>
          <figure>
            <img src={slide.image} alt={slide.imagealt || "slider image"} className="img-fluid w-100" />
          </figure>
          {/* video ho tabhi link banega, warna click par kuch nahi hoga */}
          {slide.video && (
            <a href={slide.video} data-fancybox={`${paginationClass}-${index}`} className="play-btn">
              Play Video
            </a>
          )}
        </SwiperSlide>
      ))}

      <div slot="container-end" className={`acadmic_lib_pagination ${paginationClass}`} />
    </Swiper>
  );
}