"use client";

import { useEffect, useRef } from "react";

const STICKY_TOP = 100; // top se distance (px)

export default function ProgStickyBox({
  children,
}: {
  children: React.ReactNode;
}) {
  const stickyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sticky = stickyRef.current;
    const section = sticky?.closest(".programs_details");
    if (!sticky || !section) return;

    let ticking = false;

    const handleSticky = () => {
  const sectionRect = section.getBoundingClientRect();
  const stickyHeight = sticky.offsetHeight;

  // FAQ section component ke bahar hai, isliye har baar fresh dhundho
  const faq = document.querySelector(".program_faq");
  const faqTop = faq ? faq.getBoundingClientRect().top : Infinity;

  // jo pehle aaye wahi end boundary: section ka bottom ya FAQ ka top
  const endLine = Math.min(sectionRect.bottom, faqTop);

  const shouldFix =
    sectionRect.top <= STICKY_TOP && endLine > stickyHeight + STICKY_TOP;

  sticky.classList.toggle("fixed", shouldFix);
};

    // scroll par har frame mein sirf ek baar chale
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        handleSticky();
        ticking = false;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", handleSticky);

    handleSticky(); // initial check

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", handleSticky);
    };
  }, []);

  return (
    <div className="prog_sticky" ref={stickyRef}>
      {children}
    </div>
  );
}