"use client";

import { useEffect, useRef } from "react";

// The HTML carries the year of the last build; the browser corrects it after mounting.
export default function CopyrightYear() {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (ref.current) ref.current.textContent = String(new Date().getFullYear());
  }, []);

  return (
    <span ref={ref} suppressHydrationWarning>
      {new Date().getFullYear()}
    </span>
  );
}
