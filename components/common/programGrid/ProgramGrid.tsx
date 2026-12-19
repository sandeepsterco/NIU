"use client";

import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import type { IPrograms } from "@/types";
import "swiper/css";
import './programGrid.css'

export default function ProgramGrid({ data }: { data: IPrograms[] }) {
  if (!data?.length) return null;

  return (
    <div className="pgm_slider" data-aos="fade-up" data-aos-duration="800" data-aos-delay="200">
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
        {data.map((program) => (
          <SwiperSlide key={program.id}>
            <figure>
              <img src={program.image} alt={program.name} className="img-fluid w-100" />
              <figcaption>
                <div className="caption">
                  <p>{program.name}</p>
                  <div className="left_btn btn_hovefct">
                    <img src="/images/icons/left-errow.svg" alt="icon" />
                  </div>
                </div>
                <Link
                  href={`/programs/${program.slug}`}
                  className="link_stretched"
                  aria-label={program.name}
                />
              </figcaption>
            </figure>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}