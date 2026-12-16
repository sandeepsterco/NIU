"use client";

import { useEffect, useState } from "react";

export default function Counter({ start, target }: { start: number; target: number }) {
  const [value, setValue] = useState(target);
  const decimals = target % 1 !== 0 ? 1 : 0;

  useEffect(() => {
    let frame = 0;
    let step = 0;

    const update = () => {
      step += 1;
      setValue(start + ((target - start) * step) / 100);
      if (step < 100) frame = requestAnimationFrame(update);
    };

    frame = requestAnimationFrame(update);
    return () => cancelAnimationFrame(frame);
  }, [start, target]);

  return <span className="num">{value.toFixed(decimals)}</span>;
}