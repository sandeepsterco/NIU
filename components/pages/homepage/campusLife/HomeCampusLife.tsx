"use client";

import { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Counter from "@/components/common/Counter";
import "./homeCampusLife.css";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// Static for now, will come from the API later
const menu = ["Clubs & Societies", "NCC", "Cultural Activities", "NSS"];

interface IAdditionInfo {
  count: string;
  hasplus: boolean;
  addtext: string;
  title: string;
}

interface ISlide {
  desktopimage: string;
  mobileimage: string;
  alt: string;
  title: string;
  description: string;
}

interface ICampusLife {
  subtitle: string;
  title: string;
  btnlink: string;
  additioninfo: IAdditionInfo[];
  subdescription: string;
  slidesgroup: ISlide[];
}

export default function HomeCampusLife({ data }: { data: ICampusLife }) {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const section = sectionRef.current!;
      const head = section.querySelector<HTMLElement>(".heading_grid")!;
      const wrappers = gsap.utils.toArray<HTMLElement>(".campus_wrapper", section);
      const cards = gsap.utils.toArray<HTMLElement>(".campus_item", section);

      // Where the cards stop, just below the pinned heading
      const getHeaderOffset = () => head.getBoundingClientRect().height - 20;

      // 1. Pin the heading
      ScrollTrigger.create({
        trigger: head,
        start: "top 150px",
        endTrigger: section,
        end: "bottom bottom",
        pin: true,
        pinSpacing: false,
        anticipatePin: 1,
      });

      wrappers.forEach((wrapper, i) => {
        // 2. Pin each card, 50px lower than the previous one
        ScrollTrigger.create({
          trigger: wrapper,
          start: () => `top ${getHeaderOffset() + i * 50}px`,
          endTrigger: section,
          end: "bottom bottom",
          pin: true,
          pinSpacing: false,
          anticipatePin: 1,
        });

        // 3. Scale down the card as the next one covers it
        if (i < wrappers.length - 1) {
          gsap.to(cards[i], {
            scale: 1 - (wrappers.length - i) * 0.04,
            transformOrigin: "top center",
            ease: "none",
            scrollTrigger: {
              trigger: wrappers[i + 1],
              start: "top bottom",
              end: () => `top ${getHeaderOffset() + (i + 1) * 20}px`,
              scrub: true,
            },
          });
        }
      });
    },
    { scope: sectionRef }
  );

  const slides = data?.slidesgroup ?? [];

  return (
    <section className="campus_life" ref={sectionRef}>
      <div className="container">
        <div className="heading_grid">
          <div className="life_heading" data-aos="fade-up" data-aos-duration="800">
            {data?.subtitle && (
              <h5 className="title_24" dangerouslySetInnerHTML={{ __html: data.subtitle }} />
            )}
            {data?.title && (
              <blockquote className="title_45" dangerouslySetInnerHTML={{ __html: data.title }} />
            )}
            {data?.btnlink && (
              <Link href={data.btnlink} className="load_more">
                <div className="line"></div>
                <p>Learn More</p>
              </Link>
            )}
          </div>

          <div className="life_fact" data-aos="fade-up" data-aos-duration="800">
            {data?.additioninfo?.length > 0 && (
              <div className="fact_wrap">
                {data.additioninfo.map((info, index) => (
                  <div className="counter_wrap" key={index}>
                    <div className="counter">
                      <Counter start={10} target={info.count} />
                      {info.addtext}
                      {info.hasplus && <sup>+</sup>}
                    </div>
                    {info.title && <p dangerouslySetInnerHTML={{ __html: info.title }} />}
                  </div>
                ))}
              </div>
            )}
            {data?.subdescription && (
              <p dangerouslySetInnerHTML={{ __html: data.subdescription }} />
            )}
          </div>
        </div>
      </div>

      {slides.map((slide, index) => (
        <div className="campus_wrapper" data-slide={`slide0${index + 1}`} key={index}>
          <div className="campus_item">
            <figure>
              <picture>
                {slide.mobileimage && <source media="(max-width: 767px)" srcSet={slide.mobileimage} />}
                <img
                  src={slide.desktopimage || '/images/placeholder/hmcampus_life1.webp'}
                  alt={slide.alt || "campus life"}
                  className="img-fluid w-100"
                  onLoad={() => ScrollTrigger.refresh()} // image height changes pin positions
                />
              </picture>
              <figcaption>
                <div className="container">
                  <div className="caption_grid">
                    <div className="caption" data-aos="fade-up" data-aos-duration="800">
                      {slide.title && <h5 dangerouslySetInnerHTML={{ __html: slide.title }} />}
                      {slide.description && <p dangerouslySetInnerHTML={{ __html: slide.description }} />}
                    </div>
                    <div className="caption_menu">
                      <ul>
                        {(index === 0 ? [...menu, "NIU Events"] : menu).map((item) => (
                          <li key={item}>
                            <a href="#0">{item}</a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </figcaption>
            </figure>
          </div>
        </div>
      ))}
    </section>
  );
}