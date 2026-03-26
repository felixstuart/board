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
      className={`px-3 py-1 rounded-full text-xs font-semibold transition-all border ${
        following
          ? "border-slate-200 text-slate-500 dark:border-slate-600 dark:text-slate-400 hover:border-red-200 hover:text-red-400"
          : `${theme?.background ?? "bg-indigo-500"} text-white border-transparent hover:opacity-90`
      } disabled:opacity-50`}
    >
      {following ? "Following" : "Follow"}
    </button>
  );
}
