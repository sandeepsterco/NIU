"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import type Swiper from "swiper";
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