"use client";

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";

export default function ClientModal({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const dialogRef = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (!dialogRef.current?.open) {
      dialogRef.current?.showModal();
    }
  }, []);

  function onDismiss() {
    router.back();
  }

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-hidden bg-chalk/60">
      <dialog
        ref={dialogRef}
        className="w-1/2 border border-chalk/30 bg-manila shadow-[8px_8px_0_0_rgba(34,48,42,0.2)]"
      >
        {/* "X" button in the top-right corner */}
        <button
          type="button"
          aria-label="Close"
          className="absolute right-3 top-2 font-marginalia text-lg text-chalk/50 transition-colors hover:text-ditto"
          onClick={onDismiss}
        >
          ×
        </button>
        {children}
      </dialog>
    </div>,
    document.getElementById("modal-root")!
  );
}
