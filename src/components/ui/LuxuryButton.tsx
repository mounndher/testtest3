"use client";

import type { ButtonHTMLAttributes, AnchorHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost";

const baseStyles =
  "inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-3.5 text-[13px] font-medium tracking-[0.06em] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B69B74] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF8F5] disabled:pointer-events-none disabled:opacity-50 cursor-pointer";

const variantStyles: Record<Variant, string> = {
  primary:
    "bg-[#22201E] text-[#FAF8F5] hover:bg-[#3A3531] shadow-[0_16px_32px_-12px_rgba(34,32,30,0.28)] hover:shadow-[0_20px_38px_-12px_rgba(34,32,30,0.36)] hover:-translate-y-0.5",
  secondary:
    "border border-[#22201E]/25 bg-transparent text-[#22201E] hover:border-[#B69B74] hover:bg-[#F3EFEA]/80 hover:-translate-y-0.5",
  ghost:
    "border border-[#E8E2D9] bg-[#FFFFFF]/80 text-[#22201E] hover:border-[#B69B74] hover:bg-[#FFFFFF] shadow-luxury hover:-translate-y-0.5",
};

interface LuxuryButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  children: ReactNode;
}

export function LuxuryButton({
  variant = "primary",
  className,
  children,
  ...props
}: LuxuryButtonProps) {
  return (
    <button
      className={cn(baseStyles, variantStyles[variant], className)}
      {...props}
    >
      {children}
    </button>
  );
}

interface LuxuryLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: Variant;
  children: ReactNode;
}

export function LuxuryLink({
  variant = "primary",
  className,
  children,
  ...props
}: LuxuryLinkProps) {
  return (
    <a
      className={cn(baseStyles, variantStyles[variant], className)}
      {...props}
    >
      {children}
    </a>
  );
}
