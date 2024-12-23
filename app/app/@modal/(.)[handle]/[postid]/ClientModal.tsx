"use client";

import { useContext, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import ProfileMini from "@/components/profilemini";
import { DynamicStyle } from "@/dynamicstyleservice";
import ReducedPostWrapper from "./ReducedPostWrapper";
import { DynamicStyleContext } from "@/app/dynamicstylecontext";
import { ProfileContext } from "@/app/profilecontext";
import { useUser } from "@auth0/nextjs-auth0/client";
import { Profile } from "@prisma/client";
import { profile } from "console";

export default function ClientModal({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const dialogRef = useRef<HTMLDialogElement>(null);

  const { user } = useUser();
  const dynamicStyles = useContext(DynamicStyleContext) as DynamicStyle;
  const profile = useContext(ProfileContext) as Profile & {
    clubs?: { name: string }[];
  };
  if (!profile) return null;

  useEffect(() => {
    if (!dialogRef.current?.open) {
      dialogRef.current?.showModal();
    }
  }, []);

  function onDismiss() {
    router.back();
  }

  return createPortal(
    <div className="fixed inset-0 dark:bg-white dark:bg-opacity-20 bg-black bg-opacity-50 flex items-center justify-center z-50 overflow-y-hidden felx">
      <dialog
        ref={dialogRef}
        className="rounded-md w-1/2 border-2 border-slate-100 dark:border-slate-600 p-8 dark:bg-slate-800"
      >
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
