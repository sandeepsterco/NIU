"use client";

import { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import useFancybox from "@/hooks/useFancybox";
import { resolveVideo } from "@/lib/video";
import type { IAlumniStudent } from "@/types";
import "swiper/css";

export default function AlumniSlider({ alumni }: { alumni: IAlumniStudent[] }) {
  const [expanded, setExpanded] = useState(0);
  const [swiper, setSwiper] = useState<SwiperType | null>(null);
  const galleryRef = useFancybox();

  // Recalculate the layout after the slide width changes
  useEffect(() => {
    const timer = setTimeout(() => swiper?.update(), 50);
    return () => clearTimeout(timer);
  }, [expanded, swiper]);

  if (!alumni?.length) return null;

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
        {alumni.map((person, index) => {
          const video = resolveVideo(person);

          return (
            <SwiperSlide key={person.id ?? `${person.name}-${index}`} className={expanded === index ? "is-expanded" : ""}>
              <figure>
                {person.image_thumbnail && (
                  <img src={person.image_thumbnail} alt={person.name} className="img-fluid" />
                )}
                <figcaption>
                  <div className="capimg_grid">
                    <div className="studnt_info">
                      <img src="/images/icons/quote-green.svg" className="img-fluid" alt="" />
                      {person.message && <blockquote>{person.message}</blockquote>}
                      <div className="name_deg">
                        <h5>{person.name}</h5>
                        <ul>
                          {person.course && <li>{person.course}</li>}
                          {person.batch && <li>Batch {person.batch}</li>}
                        </ul>
                      </div>
                    </div>
                    {person.video_thumbnail && (
                      <figure>
                        <img
                          src={person.video_thumbnail}
                          alt={person.name}
                          className="img-fluid w-100"
                        />
                      </figure>
                    )}
                  </div>
                  {video && (
                    <a
                      data-fancybox="hmalumni-gallery"
                      className="video_icon"
                      href={person.video_iframe || video.src}
                      aria-label={`Play video of ${person.name}`}
                    >
                      <img src="/images/icons/video-round-icon.svg" alt="" />
                    </a>
                  )}
                </figcaption>
              </figure>
              <div className="alumni_detail">
                <h5>{person.name}</h5>
                <p>
                  {person.course} {person.batch && <><span>Batch</span> {person.batch}</>}
                </p>
              </div>
            </SwiperSlide>
          );
        })}
      </Swiper>
    </div>
  );
}