"use client";

import type { ComponentProps } from "react";
import useFancybox from "@/hooks/useFancybox";

export default function FancyboxFigure(props: ComponentProps<"figure">) {
  const ref = useFancybox<HTMLElement>();

  return <figure {...props} ref={ref} />;
}