"use client";

import { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import useFancybox from "@/hooks/useFancybox";
import "swiper/css";

const alumni = [
  { name: "Prathyarthi Kashyap", quoteName: "Deeksha G", image: "deeksha-hmalumni" },
  { name: "Rohit Kumar", quoteName: "Rohit Kumar", image: "rohit-kumar-hmalumni" },
  { name: "Prathyarthi Kashyap", quoteName: "Rohit Kumar", image: "prathyarthi-hmalumni" },
  { name: "Rohit Kumar", quoteName: "Rohit Kumar-1", image: "rohit-kumar-hmalumni" },
  { name: "Prathyarthi Kashyap", quoteName: "Prathyarthi Kashyap-5", image: "prathyarthi-hmalumni" },
];

export default function AlumniSlider() {
  const [expanded, setExpanded] = useState(0);
  const [swiper, setSwiper] = useState<SwiperType | null>(null);
  const galleryRef = useFancybox();

  // Recalculate the layout after the slide width changes
  useEffect(() => {
    const timer = setTimeout(() => swiper?.update(), 50);
    return () => clearTimeout(timer);
  }, [expanded, swiper]);

  return (
    <div ref={galleryRef}>
      <Swiper
        className="hmalumni"
        slidesPerView="auto"
        speed={1000}
        roundLengths
        watchOverflow
        observer
        observeParents
        spaceBetween={20}
        breakpoints={{
          575: { spaceBetween: 15 },
          767: { spaceBetween: 20 },
          1028: { spaceBetween: 12 },
          1920: { spaceBetween: 20 },
        }}
        onSwiper={setSwiper}
        onClick={(s) => {
          const clickedIndex = s.clickedIndex;
          if (!s.clickedSlide || clickedIndex === undefined) return;
          setExpanded(clickedIndex);
          s.slideTo(clickedIndex, 1000);
        }}
      >
        {alumni.map((person, index) => (
          <SwiperSlide key={index} className={expanded === index ? "is-expanded" : ""}>
            <figure>
              <img src={`/images/homepage/alumni/${person.image}.webp`} alt={person.name} className="img-fluid" />
              <figcaption>
                <div className="capimg_grid">
                  <div className="studnt_info">
                    <img src="/images/icons/quote-green.svg" className="img-fluid" alt="" />
                    <blockquote>
                      NIU gave me the knowledge, confidence, and opportunities to build a successful career.”
                    </blockquote>
                    <div className="name_deg">
                      <h5>{person.quoteName}</h5>
                      <ul>
                        <li>B.Tech CSE</li>
                        <li>Batch 2025</li>
                      </ul>
                    </div>
                  </div>
                  <figure>
                    <img src="/images/homepage/alumni/hmalum-deeksha.webp" alt={person.quoteName} className="img-fluid w-100" />
                  </figure>
                </div>
                <a
                  data-fancybox="hmalumni-gallery"
                  className="video_icon"
                  href="/video/niu.mp4"
                  aria-label="Play video"
                >
                  <img src="/images/icons/video-round-icon.svg" alt="" />
                </a>
              </figcaption>
            </figure>
            <div className="alumni_detail">
              <h5>{person.name}</h5>
              <p>
                B.Tech CSE <span>Batch</span> 2026
              </p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}