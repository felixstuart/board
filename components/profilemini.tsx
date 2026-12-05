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
    <div className="flex w-full min-w-0 items-center justify-between gap-3">
      <div className="flex min-w-0 flex-nowrap items-center">
        {/* Square, like the initial chips on the notice board. */}
        <img
          src={user?.profileImageUrl}
          alt=""
          className="h-11 w-11 flex-shrink-0 border border-chalk/25 object-cover"
        />
        <div className="min-w-0 pl-4">
          <Link href={`/app/${user.handle}`}>
            <div className="truncate font-plex text-[0.95rem] font-medium text-chalk">
              {user.username}
            </div>
            <div
              // Handles are lowercase on the record; uppercasing them both
              // misreads and costs the width that forces truncation.
              className={`truncate font-marginalia text-[0.75rem] tracking-[0.02em] ${theme?.text ?? "text-indigo-500"}`}
            >
              @{user.handle}
            </div>
          </Link>
        </div>
      </div>
      {currentUserId && currentUserId !== user.id && isFollowing !== undefined && (
        <FollowButton
          leaderId={user.id}
          isFollowing={isFollowing}
          theme={theme}
        />
      )}
    </div>
  );
}
