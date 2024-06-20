import React from "react";

import IconRow from "./IconRow";
import { ProfileMini, DummyProfile } from "./profilemini";
import { Link } from "react-router-dom";
import { useState } from "react";

const Post = ({ user, post, likedState, via }) => {
  if (post.clubId != null) {
    via = post.club.name;
  }
  const date = new Date(post?.createdAt);
  const dateStr = date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  console.log(post);

  // split the post into an array of strings by spaces
  const postArr = post.data.split(" ");

  const [likes, setLikes] = useState(post?.likedBy?.length || 0);
  return (
    <div className="border-2 rounded-lg border-slate-200">
      <div className="p-8">
        <ProfileMini user={user} />
        {post.club != null ? (
          <p className="text-slate-400 text-sm">via {via}</p>
        ) : null}
        <div className="space-y-4 pt-4">
          <p className="text-slate-700 text-justify">
            {postArr.map((str) => {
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
                  return <span className="text-indigo-500">{strArr[0]} </span>;
                } else {
                  // just return it normal
                  return <span className="text-indigo-500">{str} </span>;
                }
              }
              {
                /* if the string starts with a @, it's a mention... link these up instead of span*/
              }
              if (str.startsWith("@")) {
                return (
                  <Link
                    className="text-indigo-500"
                    to={`/app/${str.substring(1)}`}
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
                  />
                );
              }
              // leave anything else
              return <span>{str} </span>;
            })}
          </p>
          <div className="flex flex-nowrap">
            <div>
              <IconRow
                likeCount={post.likedBy.length}
                post_id={post.id}
                likedState={likedState}
                date={dateStr}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const ReducedPost = ({ user, post, likedState, via }) => {
  console.log(post);
  if (post.clubId !== null) {
    via = post.club?.name;
  }
  const date = new Date(post?.createdAt);
  const dateStr = date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
  // handle the like button

  // split the post into an array of strings by spaces
  const postArr = post.data.split(" ");

  return (
    <div className="border-2 rounded-lg border-slate-200 bg-white">
      <div className="p-8">
        <ProfileMini user={user} />
        <p className="text-slate-400 text-sm">via {via}</p>
        <div className="space-y-4 pt-4">
          <p className="text-slate-700 text-justify">
            {postArr.map((str) => {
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
                  return <span className="text-indigo-500">{strArr[0]} </span>;
                } else {
                  // just return it normal
                  return <span className="text-indigo-500">{str} </span>;
                }
              }
              {
                /* if the string starts with a @, it's a mention... link these up instead of span*/
              }
              if (str.startsWith("@")) {
                return (
                  <Link
                    className="text-indigo-500"
                    to={`/app/${str.substring(1)}`}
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
                  />
                );
              }
              // leave anything else
              return <span> {str} </span>;
            })}
          </p>
          <div className="flex flex-nowrap">
            <div className="float-left px-4">
              <p className="text-slate-400">{dateStr}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const DummyPost = ({ user, post }) => {
  const date = new Date(post?.createdAt);
  const dateStr = date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
  // handle the like button

  // split the post into an array of strings by spaces
  const postArr = post.data.split(" ");

  return (
    <div className="border-2 rounded-lg border-slate-200 bg-white">
      <div className="p-8">
        <DummyProfile user={user} />
        <div className="space-y-4 pt-4">
          <p className="text-slate-700 text-justify">
            {postArr.map((str) => {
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
                  return <span className="text-indigo-500">{strArr[0]} </span>;
                } else {
                  // just return it normal
                  return <span className="text-indigo-500">{str} </span>;
                }
              }
              {
                /* if the string starts with a @, it's a mention... link these up instead of span*/
              }
              if (str.startsWith("@")) {
                return (
                  <p className="text-indigo-500" key={str[0]}>
                    {str}{" "}
                  </p>
                );
              }
              // if the string starts with ?img, it's an image
              if (str.startsWith("?img")) {
                return (
                  <img
                    src={str.split("?img")[1]}
                    className="w-full h-3/4 rounded-lg"
                  />
                );
              }
              // leave anything else
              return <span> {str} </span>;
            })}
          </p>
          <div className="flex flex-nowrap">
            <div className="float-left px-4">
              <p className="text-slate-400">{dateStr}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const Reply = ({ user, reply, replyingTo }) => {
  const date = new Date(reply?.createdAt);
  console.log(reply);
  const dateStr = date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
  // handle the like button

  // split the post into an array of strings by spaces
  const postArr = reply.data.split(" ");
  const qoute = (fullString) => {
    return '"' + fullString.slice(0, 5) + '"...';
  };

  return (
    <div className="border-2 rounded-lg border-slate-200">
      <div className="p-8">
        <ProfileMini user={user} />
        <div className="space-y-4 pt-4">
          <p className="text-gray-400 text-sm">
            Replying to {qoute(reply.post.data)}
          </p>

          <p className="text-slate-700 text-justify">
            {postArr.map((str) => {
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
                  return <span className="text-indigo-500">{strArr[0]} </span>;
                } else {
                  // just return it normal
                  return <span className="text-indigo-500">{str} </span>;
                }
              }
              {
                /* if the string starts with a @, it's a mention... link these up instead of span*/
              }
              if (str.startsWith("@")) {
                return (
                  <Link
                    className="text-indigo-500"
                    to={`/app/${str.substring(1)}`}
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
                  />
                );
              }
              // leave anything else
              return <span>{str} </span>;
            })}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Post;
