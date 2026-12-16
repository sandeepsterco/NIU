"use client";

import { useEffect, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { Fancybox } from "@fancyapps/ui/dist/fancybox/";
import "@fancyapps/ui/dist/fancybox/fancybox.css";
import "swiper/css";
import "swiper/css/pagination";

type Slide = { image: string; counter: React.ReactNode };

export default function AboutSlider({ slides }: { slides: Slide[] }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    Fancybox.bind(root, "[data-fancybox]", {
        Carousel: {
            Thumbs: false,
        },
    });
    return () => {
      Fancybox.unbind(root, "[data-fancybox]");
      Fancybox.close();
    };
  }, []);

  return (
    <div ref={rootRef}>
      <Swiper
        className="hmabout"
        modules={[Autoplay, Pagination]}
        loop
        speed={2000}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        pagination={{ el: ".about-pagination", clickable: true }}
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.image}>
            <figure>
              <img src={slide.image} alt="NIU campus" className="img-fluid w-100" />
              <figcaption>
                <div className="container">
                  <div className="fact_wrap">
                    <div className="counter">
                      {slide.counter}K<sup>+</sup>
                    </div>
                    <p>students</p>
                  </div>
                </div>
                <a
                  data-fancybox="hmabout-gallery"
                  className="link_stretched video_icon"
                  href="/video/niu.mp4"
                  aria-label="Play video"
                >
                  <img src="/images/icons/video-round-icon.svg" alt="video round icon" />
                </a>
              </figcaption>
            </figure>
          </SwiperSlide>
        ))}

        <div slot="container-end" className="container">
          <div className="swiper-pagination about-pagination"></div>
        </div>
        <a slot="container-end" className="virtual_tour btn_hovefct" href="#0">
          <img src="/images/icons/360-degrees.svg" alt="virtual tour icon" /> Virtual Tour
        </a>
      </Swiper>
    </div>
  );
}