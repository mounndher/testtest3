"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** Native modal: keyboard containment, inert background, Escape and focus return. */
export function StudioDialog({ open, onClose, titleId, className = "", children }: {
  open: boolean; onClose: () => void; titleId: string; className?: string; children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    if (!open || !dialog) return;
    const old = document.body.style.overflow;
    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    dialog.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      dialog.close();
      document.body.style.overflow = old;
      // React may already have detached the dialog before the passive cleanup.
      // Native focus restoration is not reliable in that case.
      if (opener?.isConnected) opener.focus({ preventScroll: true });
    };
  }, [open]);
  if (!open) return null;
  return <dialog ref={ref} aria-labelledby={titleId} className={`studio-dialog ${className}`}
    onCancel={e => { e.preventDefault(); onClose(); }}
    onClick={e => { if (e.target === e.currentTarget) { const r = e.currentTarget.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) onClose(); } }}>
    {children}
  </dialog>;
}
