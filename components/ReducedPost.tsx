import Link from "next/link";
import ProfileMini from "./profilemini";
import { Post, Profile } from "@prisma/client";
import { DynamicStyle } from "@/dynamicstyleservice";
import LikeButton from "./LikeButton";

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
                if (str.startsWith("?img")) {
                  return (
                    <img
                      src={str.split("?img")[1]}
                      className="w-full h-3/4 rounded-lg"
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
