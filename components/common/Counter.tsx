"use client";

import { useEffect, useState } from "react";

export default function Counter({ start, target }: { start: number; target: number | string }) {
  const [value, setValue] = useState(Number(target));
  const decimals = Number(target) % 1 !== 0 ? 1 : 0;

  useEffect(() => {
    let frame = 0;
    let step = 0;

    const update = () => {
      step += 1;
      setValue(start + ((Number(target) - Number(start)) * step) / 100);
      if (step < 100) frame = requestAnimationFrame(update);
    };

    frame = requestAnimationFrame(update);
    return () => cancelAnimationFrame(frame);
  }, [start, target]);

  return <span className="num">{value.toFixed(decimals)}</span>;
}