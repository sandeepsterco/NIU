"use client";

import { useEffect, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { Fancybox } from "@fancyapps/ui/dist/fancybox/";
import "@fancyapps/ui/dist/fancybox/fancybox.css";
import "swiper/css";
import "swiper/css/pagination";
import { VIRTUAL_TOUR } from "@/config/config";
import Link from "next/link";
import Image from "next/image";

type Slide = {
  image: string;
  title: string;
  videoiframe: string;
  videoupload: string;
  videourl: string;
  counter: React.ReactNode;
};

const getVideoSrc = (slide: Slide) =>
  slide.videoiframe || slide.videoupload || slide.videourl || "";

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
        {slides.map((slide, index) => {
          const videoSrc = getVideoSrc(slide);

          return (
            <SwiperSlide key={`${slide.image}-${index}`}>
              <figure>
                <Image src={slide.image || '/images/placeholder/1660_700.webp'} width={1660} height={700} loading="lazy" alt={slide.title || 'NIU campus'} className="img-fluid w-100" />
                <figcaption>
                  <div className="container">
                    <div className="fact_wrap">
                      <div className="counter">{slide.counter}</div>
                      {slide.title && <p>{slide.title}</p>}
                    </div>
                  </div>
                  {videoSrc && (
                    <a
                      data-fancybox="hmabout-gallery"
                      className="link_stretched video_icon"
                      href={videoSrc}
                      aria-label="Play video"
                    >
                      <Image src="/images/icons/video-round-icon.svg" width={30} height={30} loading="lazy" alt="video round icon" />
                    </a>
                  )}
                </figcaption>
              </figure>
            </SwiperSlide>
          );
        })}

        <div slot="container-end" className="container">
          <div className="swiper-pagination about-pagination"></div>
        </div>
        <Link slot="container-end" className="virtual_tour btn_hovefct" href={VIRTUAL_TOUR ?? '/'}>
          <Image src="/images/icons/360-degrees.svg" width={27} height={20} loading="lazy" alt="virtual tour icon" /> Virtual Tour
        </Link>
      </Swiper>
    </div>
  );
}