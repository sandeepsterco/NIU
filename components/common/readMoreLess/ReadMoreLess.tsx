"use client";

import { useEffect, useRef, useState, type ComponentProps, type ReactNode } from "react";

type ReadMoreLessProps = {
  children: ReactNode;
  lines?: number;
  text?: string;
  buttonProps?: ComponentProps<"button">;
};

// Nth line jahan khatam hoti hai wahan tak ki height. Content chhota ho to null
const getClampHeight = (content: HTMLElement, lines: number) => {
  const top = content.getBoundingClientRect().top;
  const walker = document.createTreeWalker(content, NodeFilter.SHOW_TEXT);
  const range = document.createRange();
  const rects: DOMRect[] = [];

  while (walker.nextNode()) {
    if (!walker.currentNode.textContent?.trim()) continue;
    range.selectNodeContents(walker.currentNode);
    rects.push(...Array.from(range.getClientRects()));
  }

  let count = 0;
  let lineBottom = -Infinity;
  let height = 0;

  for (const rect of rects.sort((a, b) => a.top - b.top)) {
    // same line ke tukde (bold, link) dobara count nahi honge
    if (rect.top + rect.height / 2 < lineBottom) continue;
    count += 1;
    if (count > lines) return height;
    lineBottom = rect.bottom;
    height = Math.ceil(rect.bottom - top);
  }

  return null;
};

export default function ReadMoreLess({ children, lines = 4, text = "More", buttonProps }: ReadMoreLessProps) {
  const contentRef = useRef<HTMLDivElement>(null);
  const [expanded, setExpanded] = useState(false);
  // undefined = abhi measure nahi hua, null = content chhota hai
  const [height, setHeight] = useState<number | null>();

  useEffect(() => {
    const content = contentRef.current!;
    const observer = new ResizeObserver(() => setHeight(getClampHeight(content, lines)));
    observer.observe(content);
    return () => observer.disconnect();
  }, [lines]);

  return (
    <div className="read_more_less">
      <div
        style={
          expanded || height === null
            ? undefined
            : { maxHeight: height ?? `${lines * 1.5}em`, overflow: "hidden" }
        }
      >
        <div ref={contentRef} style={{ display: "flow-root" }}>
          {children}
        </div>
      </div>

      {height != null && (
        <button
          {...buttonProps}
          type="button"
          aria-expanded={expanded}
          onClick={() => setExpanded((open) => !open)}
        >
          <div className="line"></div>
          <p className="txt">{expanded ? text.replace(/more/i, "Less") : text}</p>
        </button>
      )}
    </div>
  );
}