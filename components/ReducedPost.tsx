"use client";
import Link from "next/link";
import ProfileMini from "./profilemini";
import { Post, Profile } from "@prisma/client";
import { DynamicStyle } from "@/dynamicstyleservice";
import LikeButton from "./LikeButton";
import { useState } from "react";
import Image from "next/image";

export default function ReducedPost({
  profile,
  post,
  theme,
}: {
  profile: Profile;
  post: Post & { club?: { name: string }; likedBy: Profile[] };
  theme?: DynamicStyle;
}): React.ReactElement {
  let via;
  if (post.clubId !== null) {
    via = post.club?.name;
  }
  const date = new Date(post?.createdAt);
  const dateStr = date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
  const [imageError, setImageError] = useState<{ [key: string]: boolean }>({});

  const liked = (profile: Profile) => profile.id === post.userId;
  // split the post into an array of strings by spaces
  const postArr = post.postData.split(" ");
  return (
    <div className="border-2 rounded-md dark:border-slate-800">
      <div className="p-8">
        <ProfileMini user={profile} theme={theme} />
        {post.clubId && <p className="text-slate-400 text-sm">via {via}</p>}
        <div className="space-y-4 pt-4">
          <p className="text-slate-700 text-justify dark:text-white">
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
                // if the image returns a 404, return a div saying the image is missing
                // if the image is not a 404, return the image
                return imageError[index] ? (
                  <div key={index} className="p-2 bg-red-300/75 rounded-md">
                    <span className="flex items-center space-x-2">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke-width="1.5"
                        stroke="currentColor"
                        className="size-4 text-red-600/75"
                      >
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z"
                        />
                      </svg>
                      <h2 className="text-red-600/50 font-bold text-sm">
                        This image couldn't be loaded.
                      </h2>
                    </span>
                  </div>
                ) : (
                  <Image
                    alt="Image"
                    src={imageUrl}
                    onError={() =>
                      setImageError({ ...imageError, [index]: true })
                    }
                    width={300}
                    height={300}
                    key={index}
                  />
                );
              }
              // leave anything else
              return <span key={index}> {str} </span>;
            })}
          </p>

          <div className="flex flex-nowrap">
            <div className="flex space-x-4 ">
              <LikeButton
                initialLikedState={post.likedBy.some(liked)}
                postId={post.id}
              />
              <p className="text-slate-400">{dateStr}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
