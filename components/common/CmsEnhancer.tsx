"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import AOS from "aos";
import type Swiper from "swiper";
import "aos/dist/aos.css";
// import { InitTabs } from "@/lib/cms/initTabs";
// import { scheduleRefreshAOSSequence } from "@/components/common/aos";


function waitForLayout() {
  return new Promise<void>((resolve) => {
    requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
  });
}

export default function CmsEnhancer({ containerId }: { containerId: string }) {
  const pathname = usePathname();
  
  useEffect(() => {
    let cancelled = false;
    let instances: Swiper[] = [];

    const cleanupFns: (() => void)[] = [];

    async function init() {

      await waitForLayout();
      if (cancelled) return;



      const root = document.getElementById(containerId);
      if (!root) return;

      if(root.querySelector('[data-aos]')){
        AOS.init({once:true});
        AOS.refreshHard();
      }

      root.querySelectorAll<HTMLElement>(".soetlab_wrap").forEach((wrap) => {
        const panels = Array.from(wrap.querySelectorAll<HTMLElement>(".panel"));
        if (!panels.length) return;

        // the one marked "active" in the HTML, otherwise the middle one
        const defaultPanel =
          wrap.querySelector<HTMLElement>(".panel.active") ??
          panels[Math.floor(panels.length / 2)];

        const setActive = (active: HTMLElement) =>
          panels.forEach((panel) => panel.classList.toggle("active", panel === active));
        const reset = () => setActive(defaultPanel);

        reset();

        panels.forEach((panel) => {
          const activate = () => setActive(panel);
          panel.addEventListener("mouseenter", activate);
          panel.addEventListener("click", activate);
          cleanupFns.push(() => {
            panel.removeEventListener("mouseenter", activate);
            panel.removeEventListener("click", activate);
          });
        });

        wrap.addEventListener("mouseleave", reset);
        cleanupFns.push(() => wrap.removeEventListener("mouseleave", reset));
      });

      // Initialize tabs
      if (root.querySelector(".tabbed-content")) {
        // InitTabs(root);
      }


      // cleanupFns.push(scheduleRefreshAOSSequence());
    }

    init();

    return () => {
      cancelled = true;
      instances.forEach((s) => s.destroy(true, true));
      instances = [];
      
      cleanupFns.forEach((cleanup) => cleanup());
    };
  }, [containerId, pathname]);

  return null;
}