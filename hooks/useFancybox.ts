"use client";

import { useEffect, useRef } from "react";
import { Fancybox } from "@fancyapps/ui/dist/fancybox/";
import "@fancyapps/ui/dist/fancybox/fancybox.css";

export default function useFancybox<T extends HTMLElement = HTMLDivElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    Fancybox.bind(root, "[data-fancybox]", { Carousel: { Thumbs: false } });
    return () => {
      Fancybox.unbind(root, "[data-fancybox]");
      Fancybox.close();
    };
  }, []);

  return ref;
}