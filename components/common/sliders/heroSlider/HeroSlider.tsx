"use client";

import { useId, type ReactNode } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Pagination } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";

import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";
import Link from "next/link";

export type HeroSlide = {
  desktopimage: string;
  mobileimage: string;
  imagealt: string;
  title: ReactNode;
  description?: string;
  date?: string;
  category?: string;
  link?: string;
  subTitle?: ReactNode;
};

type HeroSliderProps = {
  slides: HeroSlide[];
  className?: string;
  delay?: number;
  variant?: "home" | "news";
  containerClass?: string;
};

const RADIUS = 14;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export default function HeroSlider({
  slides,
  className = "home_slide",
  delay = 7000,
  variant = "home",
  containerClass = "container-lg",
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
      autoplay={hasMultiple ? { delay, disableOnInteraction: false } : false}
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
        <SwiperSlide key={`${slide.desktopimage}-${index}`}>
          <picture>
            <source media="(min-width:992px)" srcSet={slide.desktopimage || '/images/placeholder/banner.webp'} />
            <img
              src={slide.mobileimage || '/images/placeholder/banner-mobile.webp'}
              alt={slide.imagealt || 'banner image'}
              className="img-fluid w-100"
              fetchPriority={index === 0 ? "high" : "auto"}
            />
          </picture>

          <div className="caption_wrap">
            <div className={variant === "news" ? "container" : containerClass}>
              {variant === "news" ? (
                <div className="col-lg-3">
                  <div className="caption">
                    <div className="date">
                      <time>{slide.date}</time>
                      <span>{slide.category}</span>
                    </div>
                    <div className="heading">{slide.title}</div>
                    {slide.link && (
                      <div className="read_more">
                        <Link href={slide.link}>Know More</Link>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="caption">
                  {slide.subTitle &&
                    (typeof slide.subTitle === "string" ? (
                      <p className="subTitle" dangerouslySetInnerHTML={{ __html: slide.subTitle }} />
                    ) : (
                      <p className="subTitle">{slide.subTitle}</p>
                    ))}
                  {slide?.title && (
                    <div className="heading">{slide.title}</div>
                  )}
                  {slide?.description && <p>{slide.description}</p>}
                </div>
              )}
            </div>
          </div>
        </SwiperSlide>
      ))}

      <div slot="container-end" className={`custom-pagination ${paginationClass}`} />
    </Swiper>
  );
}