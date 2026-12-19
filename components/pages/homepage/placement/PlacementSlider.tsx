"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import VideoCard from "./VideoCard";
import { resolveVideo } from "@/lib/video";
import type { IMPlacement } from "@/types";

export default function PlacementSlider({ placements }: { placements: IMPlacement[] }) {
  if (!placements?.length) return null;

  const slides = Array.from(
    { length: Math.ceil(6 / placements.length) },
    () => placements
  ).flat();

  return (
    <Swiper
      className="hmplcmnt_slider"
      modules={[Autoplay]}
      loop
      speed={2000}
      autoplay={{ delay: 3000, disableOnInteraction: false }}
      slidesPerView={1}
      spaceBetween={20}
      breakpoints={{
        575: { slidesPerView: 1.5, spaceBetween: 3 },
        767: { slidesPerView: 1.5, spaceBetween: 10 },
        1028: { slidesPerView: 2.95, spaceBetween: 3 },
        1700: { slidesPerView: 2.782, spaceBetween: 3 },
      }}
    >
      {slides.map((item, index) => {
        const video = resolveVideo(item);

        return (
          <SwiperSlide key={`${item.id}-${index}`}>
            {video ? (
              <VideoCard
                src={video.src}
                isEmbed={video.isEmbed}
                poster={item.thumbnail ?? undefined}
                name={item.name}
                role={item.course}
              />
            ) : (
              <figure>
                {item.thumbnail && (
                  <img src={item.thumbnail} alt={item.name} className="img-fluid w-100" />
                )}
                <figcaption>
                  <div className="name">{item.name}</div>
                  <ul className="education">
                    <li>{item.course}</li>
                    <li><span>Batch</span> {item.batch}</li>
                  </ul>
                  <div className="package">
                    <p>Package</p>
                    <div className="amount">
                      <sup>₹</sup>
                      <blockquote>{item.package}</blockquote>
                    </div>
                  </div>
                  {item.logo && (
                    <div className="placmt_logo">
                      <img src={item.logo} alt="placement logo" className="img-fluid" />
                    </div>
                  )}
                </figcaption>
              </figure>
            )}
          </SwiperSlide>
        );
      })}
    </Swiper>
  );
}