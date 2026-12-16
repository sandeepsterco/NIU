"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Counter from "@/components/common/Counter";
import "./homeCampusLife.css";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const menu = ["Clubs & Societies", "NCC", "Cultural Activities", "NSS"];

const slides = [
  { image: "/images/homepage/home-campus/hmcampus_life1.webp", title: "Connect. Create. Celebrate.", menu: [...menu, "NIU Events"] },
  { image: "/images/homepage/home-campus/hmcampus_life2.webp", title: "Connect. Create. Celebrate-2.", menu },
  { image: "/images/homepage/home-campus/hmcampus_life3.webp", title: "Connect. Create. Celebrate-3.", menu },
];

export default function HomeCampusLife() {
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

  return (
    <section className="campus_life" ref={sectionRef}>
      <div className="container">
        <div className="heading_grid">
          <div className="life_heading" data-aos="fade-up" data-aos-duration="800">
            <h5 className="title_24">Campus Life</h5>
            <blockquote className="title_45">
              World-Class Infrastructure <span>for a Balanced Life</span>
            </blockquote>
            <a href="#0" className="load_more">
              <div className="line"></div>
              <p>Learn More</p>
            </a>
          </div>
          <div className="life_fact" data-aos="fade-up" data-aos-duration="800">
            <div className="fact_wrap">
              <div className="counter_wrap">
                <div className="counter">
                  <Counter start={10} target={75} />
                  <sup>+</sup>
                </div>
                <p>Acres Green Campus</p>
              </div>
              <div className="counter_wrap">
                <div className="counter">
                  <Counter start={10} target={24} />/7
                </div>
                <p>Campus Security & Wi-Fi</p>
              </div>
            </div>
            <p>
              Academic facilities feature a well-equipped library, modern digital classrooms, spacious seminar
              halls, and highly advanced Anatomy and Biochemistry labs
            </p>
          </div>
        </div>
      </div>

      {slides.map((slide, index) => (
        <div className="campus_wrapper" data-slide={`slide0${index + 1}`} key={slide.image}>
          <div className="campus_item">
            <figure>
              <img
                src={slide.image}
                alt="campus life"
                className="img-fluid w-100"
                onLoad={() => ScrollTrigger.refresh()} // image height changes pin positions
              />
              <figcaption>
                <div className="container">
                  <div className="caption_grid">
                    <div className="caption" data-aos="fade-up" data-aos-duration="800">
                      <h5>{slide.title}</h5>
                      <p>
                        Vibrant student experiences that encourage participation, creativity, leadership, and
                        community.
                      </p>
                    </div>
                    <div className="caption_menu">
                      <ul>
                        {slide.menu.map((item) => (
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