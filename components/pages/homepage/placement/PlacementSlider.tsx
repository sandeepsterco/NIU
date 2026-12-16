"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import VideoCard from "./VideoCard";

const video = { type: "video", src: "/images/homepage/placements/niu.mp4", name: "Ali Ghodsi", role: "CEO - Databricks" } as const;

const prathyarthi = {
  type: "student", name: "Prathyarthi Kashyap", image: "/images/homepage/placements/prathyarthi-kashyap.webp",
  course: "B.Tech CSE", batch: "2025", amount: "10.50 L", logo: "/images/homepage/placements/placment-capgem.webp",
} as const;

const sahil = {
  type: "student", name: "Md. Sahil Aiyan", image: "/images/homepage/placements/sahil-aiyan.webp",
  course: "B.Tech CSE", batch: "2025", amount: "8.50 L", logo: "/images/homepage/placements/placment-tcs.webp",
} as const;

const slides = [video, prathyarthi, sahil, video, prathyarthi, sahil];

export default function PlacementSlider() {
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
      {slides.map((item, index) => (
        <SwiperSlide key={index}>
          {item.type === "video" ? (
            <VideoCard src={item.src} name={item.name} role={item.role} />
          ) : (
            <figure>
              <img src={item.image} alt={item.name} className="img-fluid w-100" />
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
                    <blockquote>{item.amount}</blockquote>
                  </div>
                </div>
                <div className="placmt_logo">
                  <img src={item.logo} alt="placement logo" className="img-fluid" />
                </div>
              </figcaption>
            </figure>
          )}
        </SwiperSlide>
      ))}
    </Swiper>
  );
}