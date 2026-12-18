"use client";

import { useEffect, useState } from "react";

// Tipp-Effekt: Das Motto erscheint Buchstabe für Buchstabe,
// danach blinkt ein Cursor am Ende.
export default function ShimmerQuote({ text }: { text: string }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (count >= text.length) return;
    const timer = setTimeout(() => setCount(count + 1), 90);
    return () => clearTimeout(timer);
  }, [count, text]);

  return (
    <div className="text-center max-w-4xl">
      <div className="accent-bar mx-auto mb-8" />
      <p
        className="text-3xl md:text-5xl lg:text-6xl font-bold leading-tight"
        aria-label={text}
      >
        <span className="shimmer-text">
          &bdquo;{text.slice(0, count)}
          {count >= text.length && <>&ldquo;</>}
        </span>
        <span className="typing-cursor" aria-hidden="true">|</span>
      </p>
      <div className="accent-bar mx-auto mt-8" />
    </div>
  );
}
