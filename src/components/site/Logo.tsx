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
      <span className={`font-display text-xl font-semibold tracking-wide ${className}`}>
        ADRON REALTY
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
