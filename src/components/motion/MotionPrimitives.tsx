import type { ReactNode } from "react";

export const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
type FrameProps = { children: ReactNode; className?: string; delay?: number; duration?: number; yOffset?: number; offset?: number };

// Editorial content is visible in the static HTML, including without JS.
// Motion is reserved for user-initiated changes, not scrolling or page load.
export function EditorialReveal({ children, className }: FrameProps) {
  return <div className={className}>{children}</div>;
}
export const EditorialImageReveal = EditorialReveal;
export function ParallaxFrame({ children, className = "" }: FrameProps) {
  return <div className={`relative overflow-hidden ${className}`}>{children}</div>;
}
