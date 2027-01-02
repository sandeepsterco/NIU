"use client";

import { useId, useRef  } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import type { IFaculty } from "@/types";

import "swiper/css";
import "swiper/css/navigation";
import "@/styles/common.css";

export default function DepartmentHomeFaculty({ faculty }: { faculty: IFaculty[] }) {
  const swiperRef = useRef<SwiperType | null>(null);

  if (!faculty?.length) return null;

  return (
    <>
      <Swiper
        className="dept_facslider"
        modules={[Autoplay]}
        onSwiper={(swiper) => { swiperRef.current = swiper; }}
        rewind={faculty.length <= 5}
        loop={faculty.length > 5}
        speed={2000}
        slidesPerView={1}
        spaceBetween={20}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        breakpoints={{
          575: { slidesPerView: 2.2, spaceBetween: 3 },
          767: { slidesPerView: 3.2, spaceBetween: 3 },
          1028: { slidesPerView: 4.25, spaceBetween: 4 },
          1920: { slidesPerView: 4.28, spaceBetween: 4 },
        }}
      >
        {faculty.map((item, index) => (
          <SwiperSlide key={`${item.name}-${index}`}>
            <figure>
              <img src={item.image} alt={item.name} className="img-fluid w-100" loading="lazy" width={400} height={400} />
            </figure>
            <div className="dept_facdetil">
              <h5>{item.name}</h5>
              <p>{item.designation}</p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="swiper_custombtn">
        <button
          type="button"
          aria-label="Previous"
          className="swiper-button-prev deptfac-prev"
          onClick={() => swiperRef.current?.slidePrev()}
        >
          <svg className="swiper-navigation-icon" width="11" height="20" viewBox="0 0 11 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M0.38296 20.0762C0.111788 19.805 0.111788 19.3654 0.38296 19.0942L9.19758 10.2796L0.38296 1.46497C0.111788 1.19379 0.111788 0.754138 0.38296 0.482966C0.654131 0.211794 1.09379 0.211794 1.36496 0.482966L10.4341 9.55214C10.8359 9.9539 10.8359 10.6053 10.4341 11.007L1.36496 20.0762C1.09379 20.3474 0.654131 20.3474 0.38296 20.0762Z" fill="currentColor"></path></svg>
        </button>
        <button
          type="button"
          aria-label="Next"
          className="swiper-button-next deptfac-next"
          onClick={() => swiperRef.current?.slideNext()}
        >
          <svg className="swiper-navigation-icon" width="11" height="20" viewBox="0 0 11 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M0.38296 20.0762C0.111788 19.805 0.111788 19.3654 0.38296 19.0942L9.19758 10.2796L0.38296 1.46497C0.111788 1.19379 0.111788 0.754138 0.38296 0.482966C0.654131 0.211794 1.09379 0.211794 1.36496 0.482966L10.4341 9.55214C10.8359 9.9539 10.8359 10.6053 10.4341 11.007L1.36496 20.0762C1.09379 20.3474 0.654131 20.3474 0.38296 20.0762Z" fill="currentColor"></path></svg>
        </button>
      </div>
    </>
  );
}