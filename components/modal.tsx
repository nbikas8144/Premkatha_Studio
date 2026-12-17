"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { X } from "lucide-react";

export function Modal({
  children,
  close,
  label,
  step,
}: {
  children: ReactNode;
  close: () => void;
  label: string;
  step?: (direction: number) => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const start = useRef(0);

  useEffect(() => {
    const modal = dialog.current!;
    modal.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      modal.close();
      document.body.style.overflow = previous;
    };
  }, []);

  return (
    <dialog
      ref={dialog}
      aria-label={label}
      onCancel={close}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") step?.(-1);
        if (e.key === "ArrowRight") step?.(1);
      }}
      onTouchStart={(e) => {
        start.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        const distance = start.current - e.changedTouches[0].clientX;
        if (Math.abs(distance) > 60) step?.(Math.sign(distance));
      }}
    >
      <button type="button" className="circle close" onClick={close} aria-label="Close">
        <X />
      </button>
      {children}
    </dialog>
  );
}
