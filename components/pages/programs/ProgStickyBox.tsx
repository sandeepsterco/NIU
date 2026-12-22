"use client";

import { useEffect, useRef, useState } from "react";

const STICKY_TOP = 100; // top se distance (px)

export default function ProgStickyBox({
  children,
}: {
  children: React.ReactNode;
}) {
  const stickyRef = useRef<HTMLDivElement>(null);
  const fixedRef = useRef(false); // scroll handler ke liye latest value
  const [fixed, setFixed] = useState(false);
  const [box, setBox] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const sticky = stickyRef.current;
    const section = sticky?.closest(".programs_details");
    if (!sticky || !section) return;

    let ticking = false;

    const applyFixed = (next: boolean) => {
      if (fixedRef.current === next) return;
      // fixed hone se PEHLE size naapo, placeholder ke liye
      if (next) {
        setBox({ width: sticky.offsetWidth, height: sticky.offsetHeight });
      }
      fixedRef.current = next;
      setFixed(next);
    };

    const handleSticky = () => {
      const sectionRect = section.getBoundingClientRect();
      const stickyHeight = sticky.offsetHeight;

      const faq = document.querySelector(".program_faq");
      const faqTop = faq ? faq.getBoundingClientRect().top : Infinity;

      // jo pehle aaye wahi end boundary: section ka bottom ya FAQ ka top
      const endLine = Math.min(sectionRect.bottom, faqTop);

      applyFixed(
        sectionRect.top <= STICKY_TOP && endLine > stickyHeight + STICKY_TOP,
      );
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        handleSticky();
        ticking = false;
      });
    };

    // resize par pehle release karo (taaki sahi size naape), phir dobara check
    const onResize = () => {
      applyFixed(false);
      requestAnimationFrame(() => requestAnimationFrame(handleSticky));
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);

    handleSticky(); // initial check

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <>
      {/* box fixed hone par uski jagah flow mein rakhta hai, layout shift nahi hota */}
      {fixed && (
        <div
          aria-hidden="true"
          className="prog_sticky_placeholder"
          style={{ width: box.width, height: box.height, flex: "0 0 auto" }}
        />
      )}
      <div
        className={`prog_sticky${fixed ? " fixed" : ""}`}
        ref={stickyRef}
      >
        {children}
      </div>
    </>
  );
}