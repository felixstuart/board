"use client";
import { easeIn, motion } from "framer-motion";
import { useContext, useEffect, useRef, useState } from "react";
import { animate } from "framer-motion";
import like from "@/app/actions/like";
import { ProfileContext } from "@/app/profilecontext";
import { Profile } from "@prisma/client";

export default function LikeButton({
  initialLikedState,
  postId,
}: {
  initialLikedState: boolean;
  postId?: string | undefined;
}) {
  const [liked, setLiked] = useState(initialLikedState);

  const shakeAnimation = {
    // simple animation to move the svg like it's "shaking"
    x: [-5, 5, -5, 5, -5, 5, 0],
    duration: 0.5,
  };

  const expandAnimation = {
    scale: [0.5, 2, 1.2, 1],
    rotate: [0, 22.5, -22.5, 0],
    duration: 0.5,
  };
  const buttonRef = useRef(null);
  const expand = () => {
    animate(buttonRef.current, expandAnimation);
  };
  const shake = () => {
    animate(buttonRef.current, shakeAnimation);
  };

  //   backend management
  const isFirstMount = useRef(true);
  const profile = useContext(ProfileContext) as Profile;
  console.log(profile);

  if (!postId) {
    throw new Error("postId is required");
  }
  const likeWithPostAndUser = like.bind(null, postId, profile.id);
  useEffect(() => {
    isFirstMount.current = false;
  }, []);

  useEffect(() => {
    if (!isFirstMount.current) {
      likeWithPostAndUser(liked);
    }
  }, [liked]);

  return (
    <div>
      <button
        onClick={(e) => {
          e.stopPropagation();
          e.preventDefault();
          setLiked(!liked);
        }}
      >
        {liked ? (
          <motion.svg
            ref={buttonRef}
            whileHover={{ scale: 0.8 }}
            onTap={shake}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="size-6 text-red-400"
          >
            <path d="m11.645 20.91-.007-.003-.022-.012a15.247 15.247 0 0 1-.383-.218 25.18 25.18 0 0 1-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0 1 12 5.052 5.5 5.5 0 0 1 16.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 0 1-4.244 3.17 15.247 15.247 0 0 1-.383.219l-.022.012-.007.004-.003.001a.752.752 0 0 1-.704 0l-.003-.001Z" />
          </motion.svg>
        ) : (
          <motion.svg
            ref={buttonRef}
            whileHover={{ scale: 0.8 }}
            onTap={expand}
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="size-6 text-slate-400 dark:text-slate-400"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z"
            />
          </motion.svg>
        )}
      </button>
    </div>
  );
}
