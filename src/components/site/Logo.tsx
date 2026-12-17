import { useEffect, useRef, useState } from "react";

import { company } from "@/lib/company";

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
        className={`inline-block font-display text-xl font-semibold tracking-wide ${className}`}
      >
        <span className="text-[oklch(0.65_0.17_250)]">ADRON</span>{" "}
        <span className="text-muted-foreground">REALTY</span>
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
