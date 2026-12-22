"use client";

import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

export interface IPrograms {
  id: number;
  name: string;
  slug: string;
  image: string;
}

export default function ProgramsSlider({ data }: { data: IPrograms[] }) {
  const [activeId, setActiveId] = useState<number | undefined>(data?.[0]?.id);

  if (!data?.length) return null;

  return (
    <div className="activity_wrapper_grp1">
      <Swiper
        modules={[Autoplay]}
        rewind
        speed={800}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        slidesPerView={1}
        spaceBetween={2}
        breakpoints={{
          575: { slidesPerView: 2, spaceBetween: 2 },
          1028: { slidesPerView: 3, spaceBetween: 2 },
        }}
      >
        {data.map((degree) => (
          <SwiperSlide key={degree.id}>
            <div
              className={`activity_card ${activeId === degree.id ? "active" : ""}`}
              onClick={() => setActiveId(degree.id)}
            >
              <img
                src={degree.image}
                alt={degree.name}
                className="img-fluid w-100"
              />
              <div className="activity_content">
                <h4>{degree.name}</h4>
              </div>
              <a href={`?degree=${degree.slug}`} className="program_links">
                {degree.name}
              </a>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}