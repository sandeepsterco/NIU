"use client";

import { useId } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Pagination } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";

import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";

export type HeroSlide = {
  desktopImage: string;
  mobileImage: string;
  alt: string;
  heading: string;
  description?: string;
};

type HeroSliderProps = {
  slides: HeroSlide[];
  className?: string; // home_slide, soet_slider, depcse_slider
  delay?: number;
};

const RADIUS = 14;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export default function HeroSlider({
  slides,
  className = "home_slide",
  delay = 7000,
}: HeroSliderProps) {
  
  const paginationClass = `pagination-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const hasMultiple = slides.length > 1;

  const resetRings = (swiper: SwiperType) => {
    swiper.pagination.bullets?.forEach((bullet) => {
      const circle = bullet.querySelector<SVGCircleElement>(".progress-ring__circle");
      if (circle) circle.style.strokeDashoffset = `${CIRCUMFERENCE}`;
    });
  };

  const updateRing = (swiper: SwiperType, _time: number, progress: number) => {
    const circle = swiper.pagination.bullets?.[swiper.realIndex]?.querySelector<SVGCircleElement>(
      ".progress-ring__circle"
    );
    // progress goes from 1 to 0
    if (circle) circle.style.strokeDashoffset = `${CIRCUMFERENCE * progress}`;
  };

  return (
    <Swiper
      className={className}
      modules={[Autoplay, EffectFade, Pagination]}
      loop={hasMultiple}
      speed={1200}
      effect="fade"
      fadeEffect={{ crossFade: true }}
      // autoplay={hasMultiple ? { delay, disableOnInteraction: false } : false}
      pagination={{
        el: `.${paginationClass}`,
        clickable: true,
        renderBullet: (index, bulletClass) => `
          <span class="${bulletClass}">
            ${index + 1}
            <svg class="progress-ring" viewBox="0 0 32 32">
              <circle class="progress-ring__circle" cx="16" cy="16" r="${RADIUS}"></circle>
            </svg>
          </span>
        `,
      }}
      onSlideChangeTransitionStart={resetRings}
      onAutoplayTimeLeft={updateRing}
    >
      {slides.map((slide, index) => (
        <SwiperSlide key={slide.desktopImage}>
          <picture>
            <source media="(min-width:992px)" srcSet={slide.desktopImage} />
            <img
              src={slide.mobileImage}
              alt={slide.alt}
              className="img-fluid w-100"
              fetchPriority={index === 0 ? "high" : "auto"}
            />
          </picture>
          <div className="caption_wrap">
            <div className="container-lg">
              <div className="caption">
                <div className="heading">{slide.heading}</div>
                {slide.description && <p>{slide.description}</p>}
              </div>
            </div>
          </div>
        </SwiperSlide>
      ))}

      <div slot="container-end" className={`custom-pagination ${paginationClass}`} />
    </Swiper>
  );
}