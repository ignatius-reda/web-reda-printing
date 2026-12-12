"use client";

import NumberFlow, { usePrefersReducedMotion } from "@number-flow/react";

const timing = { duration: 220, easing: "cubic-bezier(0.23, 1, 0.32, 1)" };

export function SpecNumber({ value, animate = false }: { value: number; animate?: boolean }) {
  const reduced = usePrefersReducedMotion();
  return (
    <NumberFlow
      className="spec"
      value={value}
      locales="id-ID"
      animated={animate && !reduced}
      transformTiming={timing}
      opacityTiming={timing}
    />
  );
}
