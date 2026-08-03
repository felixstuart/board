"use client";
import { useState, useTransition } from "react";
import { toggleFollow } from "@/app/actions/toggleFollow";
import { DynamicStyle } from "@/dynamicstyleservice";

export default function FollowButton({
  leaderId,
  isFollowing: initial,
  theme,
}: {
  leaderId: string;
  isFollowing: boolean;
  theme?: DynamicStyle;
}) {
  const [following, setFollowing] = useState(initial);
  const [pending, startTransition] = useTransition();

  const handleClick = () => {
    startTransition(async () => {
      setFollowing((f) => !f);
      await toggleFollow(leaderId);
    });
  };

  return (
    <button
      onClick={handleClick}
      disabled={pending}
      className={`border px-3.5 py-1.5 font-marginalia text-[0.6875rem] uppercase tracking-[0.14em] transition-colors ${
        following
          ? "border-chalk/30 text-chalk/60 hover:border-grade hover:text-grade"
          : `${theme?.background ?? "bg-indigo-500"} border-transparent text-white hover:opacity-90`
      } disabled:opacity-50`}
    >
      {following ? "Following" : "Follow"}
    </button>
  );
}
