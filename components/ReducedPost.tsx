"use client";
import Link from "next/link";
import ProfileMini from "./profilemini";
import { Post, Profile } from "@prisma/client";
import { DynamicStyle } from "@/dynamicstyleservice";
import LikeButton from "./LikeButton";
import { useContext, useState } from "react";
import { ProfileContext } from "@/app/profilecontext";
import Image from "next/image";

export default function ReducedPost({
  profile,
  post,
  theme,
  currentUserId,
  isFollowing,
}: {
  profile: Profile;
  post: Post & { likedBy: Profile[] };
  theme?: DynamicStyle;
  currentUserId?: string;
  isFollowing?: boolean;
}): React.ReactElement {
  const date = new Date(post?.createdAt);
  const dateStr = date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  const [imageError, setImageError] = useState(false);

  const handleError = () => {
    setImageError(true);
  };
  // A post is "liked" when the person viewing it is among its likers.
  const viewer = useContext(ProfileContext);
  const viewerId = currentUserId ?? viewer?.id;
  const liked = (liker: Profile) => liker.id === viewerId;
  // split the post into an array of strings by spaces
  const postArr = post.postData.split(" ");
  return (
    <div className="border border-chalk/25 bg-manila-deep/40">
      <div className="p-6">
        <ProfileMini
          user={profile}
          theme={theme}
          currentUserId={viewerId}
          isFollowing={isFollowing}
        />
        <div className="space-y-4 pt-4">
          <div className="font-plex text-[1rem] leading-[1.55] text-chalk">
            {postArr.map((str: String, index: number) => {
              {
                /* if the string starts with a #, it's a hashtag. We don't need to include special characters to simplofu*/
              }
              if (str.startsWith("#")) {
                // no @,or punctuation in the hashtag
                // manually scratch all that out
                if (
                  str.includes("@") ||
                  str.includes(",") ||
                  str.includes(".") ||
                  str.includes("!") ||
                  str.includes("?") ||
                  str.includes(";") ||
                  str.includes(":") ||
                  str.includes("'") ||
                  str.includes('"')
                ) {
                  // split the string into two parts: one with it, one without it
                  const strArr = str.split(/[@,./?!;:'"]/);
                  // return the first part with the special characters
                  // and a second part without them
                  return (
                    <span
                      className={theme?.text || "text-indigo-500"}
                      key={index}
                    >
                      {strArr[0]}{" "}
                    </span>
                  );
                } else {
                  // just return it normal
                  return (
                    <span
                      className={theme?.text || "text-indigo-500"}
                      key={index}
                    >
                      {str}{" "}
                    </span>
                  );
                }
              }
              {
                /* if the string starts with a @, it's a mention... link these up instead of span*/
              }
              if (str.startsWith("@")) {
                return (
                  <Link
                    className={theme?.text || "text-indigo-500"}
                    href={`/app/${str.substring(1)}`}
                    key={str[0]}
                  >
                    {str}{" "}
                  </Link>
                );
              }
              // if the string starts with ?img, it's an image
              if (str.startsWith("?img:")) {
                const imageUrl = `${process.env.NEXT_PUBLIC_BASE_URL}/api/media/fetch/${str.split("?img:")[1]}`;

                return (
                  <div key={index}>
                    {imageError ? (
                      <div className="border-l-2 border-grade bg-grade/5 px-4 py-3">
                        <span className="flex items-center space-x-2">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth={1.5}
                            stroke="currentColor"
                            className="size-4 text-grade"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z"
                            />
                          </svg>

                          <h2 className="font-marginalia text-[0.6875rem] uppercase tracking-[0.16em] text-grade">
                            This image couldn&apos;t be loaded
                          </h2>
                        </span>
                      </div>
                    ) : (
                      <img
                        src={imageUrl}
                        alt=""
                        className="max-h-1/2 max-w-1/2 border border-chalk/25"
                        onError={handleError}
                      />
                    )}
                  </div>
                );
              }
              // leave anything else
              return <span key={index}> {str} </span>;
            })}
          </div>

          <div className="flex flex-nowrap border-t border-chalk/15 pt-4">
            <div className="flex items-center space-x-4">
              <LikeButton
                initialLikedState={post.likedBy.some(liked)}
                postId={post.id}
              />
              <p className="font-marginalia text-[0.6875rem] uppercase tracking-[0.14em] text-chalk/70">
                {dateStr}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
