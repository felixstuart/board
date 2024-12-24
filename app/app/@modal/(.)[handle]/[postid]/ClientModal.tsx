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
    <div className="fixed inset-0 dark:bg-white dark:bg-opacity-20 bg-black bg-opacity-50 flex items-center justify-center z-50 overflow-y-hidden">
      <dialog ref={dialogRef} className="rounded-md w-1/2">
        {/* "X" button in the top-right corner */}
        <button
          type="button"
          className="absolute top-2 right-2 text-gray-500 hover:text-gray-700"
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
