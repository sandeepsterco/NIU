"use client";

import { useRef, type ComponentProps } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import "@/components/pages/homepage/campusLife/homeCampusLife.css";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function CampusStack(props: ComponentProps<"section">) {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const section = sectionRef.current!;
      const head = section.querySelector<HTMLElement>(".heading_grid");
      const wrappers = gsap.utils.toArray<HTMLElement>(".campus_wrapper", section);
      if (!head || !wrappers.length) return;

      // HTML ke data-* se settings, nahi diya to default
        const { pinTop = "150", headGap = "20", scaleStep = "0.04", stackStep = "20" } = section.dataset;

      // Card pinned heading ke just neeche rukega
      const getHeaderOffset = () => head.getBoundingClientRect().height - Number(headGap);

      // 1. Heading pin
      ScrollTrigger.create({
        trigger: head,
        start: `top ${pinTop}px`,
        endTrigger: section,
        end: "bottom bottom",
        pin: true,
        pinSpacing: false,
        anticipatePin: 1,
      });

      wrappers.forEach((wrapper, i) => {
        // 2. Har card pichle se 50px neeche pin hoga
        ScrollTrigger.create({
          trigger: wrapper,
          start: () => `top ${getHeaderOffset() + i * 50}px`,
          endTrigger: section,
          end: "bottom bottom",
          pin: true,
          pinSpacing: false,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        });

        // 3. Next card aate hi current card chhota hoga
        const card = wrapper.querySelector<HTMLElement>(".campus_item");
        if (card && i < wrappers.length - 1) {
          gsap.to(card, {
            scale: 1 - (wrappers.length - i) * Number(scaleStep),
            transformOrigin: "top center",
            ease: "none",
            scrollTrigger: {
              trigger: wrappers[i + 1],
              start: "top bottom",
              end: () => `top ${getHeaderOffset() + (i + 1) * Number(stackStep)}px`,
              scrub: true,
              invalidateOnRefresh: true,
            },
          });
        }
      });

      // Image load hone par pin positions dobara calculate karo
      const refresh = () => ScrollTrigger.refresh();
      const images = Array.from(section.querySelectorAll("img"));
      images.forEach((img) => img.addEventListener("load", refresh));
      return () => images.forEach((img) => img.removeEventListener("load", refresh));
    },
    { scope: sectionRef }
  );

  return <section {...props} ref={sectionRef} />;
}