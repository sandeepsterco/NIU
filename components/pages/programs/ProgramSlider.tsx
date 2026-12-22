"use client";

import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

export interface IPrograms {
  id: number;
  name: string;
  slug: string;
  image: string;
}

export default function ProgramsSlider({ data }: { data: IPrograms[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const selectedSlug = searchParams.get("degree");
  const selectedId =
    data.find((degree) => degree.slug === selectedSlug)?.id ?? data[0]?.id;
  const [activeId, setActiveId] = useState<number | undefined>(selectedId);
  const displayedActiveId = selectedSlug ? selectedId : activeId;

  if (!data?.length) return null;

  const selectDegree = (degree: IPrograms) => {
    setActiveId(degree.id);

    const params = new URLSearchParams(searchParams.toString());
    params.set("degree", degree.slug);
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };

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
            <button
              type="button"
              className={`activity_card ${displayedActiveId === degree.id ? "active" : ""}`}
              onClick={() => selectDegree(degree)}
              aria-pressed={displayedActiveId === degree.id}
            >
              <img
                src={degree.image}
                alt={degree.name}
                className="img-fluid w-100"
              />
              <div className="activity_content">
                <h4>{degree.name}</h4>
              </div>
            </button>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}