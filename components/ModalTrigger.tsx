"use client";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
export default function ModalTrigger({
  link,
  children,
}: {
  link: string;
  children: React.ReactNode;
}) {
  const router = useRouter();
  return (
    <div onClick={() => router.push(link)} style={{ cursor: "pointer" }}>
      {children}
    </div>
  );
}
