import { useEffect, useRef, useState } from "react";

import { company } from "@/lib/company";

/** The supplied logo (black tile). Falls back to a black "A" tile if the image cannot load. */
export function Logo({ className = "" }: { className?: string }) {
  const [failed, setFailed] = useState(false);
  const ref = useRef<HTMLImageElement>(null);
  // The image can fail before hydration, so onError never fires; check on mount too.
  useEffect(() => {
    const img = ref.current;
    if (img && img.complete && img.naturalWidth === 0) setFailed(true);
  }, []);

  if (failed) {
    return (
      <span
        aria-label="Adron Realty"
        className={`inline-flex aspect-square items-center justify-center bg-black font-display text-2xl font-extrabold text-primary ${className}`}
      >
        A
      </span>
    );
  }
  return (
    <img
      ref={ref}
      src={company.logoUrl}
      alt="Adron Realty logo"
      className={className}
      onError={() => setFailed(true)}
    />
  );
}
