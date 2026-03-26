import React from "react";
import Link from "next/link";
import { Profile } from "@prisma/client";
import { DynamicStyle } from "@/dynamicstyleservice";
import FollowButton from "@/components/FollowButton";

export default function ProfileMini({
  user,
  theme,
  currentUserId,
  isFollowing,
}: {
  user: Profile;
  theme?: DynamicStyle;
  // When provided, shows a follow button (omit to hide it)
  currentUserId?: string;
  isFollowing?: boolean;
}) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex flex-nowrap items-center">
        <img src={user?.profileImageUrl} className="rounded-full h-12 w-12 object-cover flex-shrink-0" />
        <div className="pl-4 dark:text-slate-50">
          <Link href={`/app/${user.handle}`}>
            <div className="font-medium">{user.username}</div>
            <div className={`text-sm ${theme?.text ?? "text-indigo-500"}`}>@{user.handle}</div>
          </Link>
        </div>
      </div>
      {currentUserId && currentUserId !== user.id && (
        <FollowButton leaderId={user.id} isFollowing={isFollowing ?? false} theme={theme} />
      )}
    </div>
  );
}
