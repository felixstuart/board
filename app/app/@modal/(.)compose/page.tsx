"use client";
import {
  ElementRef,
  FormEvent,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";

import { DynamicStyleContext } from "@/app/dynamicstylecontext";
import { ProfileContext } from "@/app/profilecontext";
import ProfileMini from "@/components/profilemini";
import { DynamicStyle } from "@/dynamicstyleservice";
import { useUser } from "@auth0/nextjs-auth0/client";
import { Profile } from "@prisma/client";
import post from "../../compose/post";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";

export default function ComposeModal() {
  const { user } = useUser();
  const [content, setContent] = useState("");

  const dynamicStyles = useContext(DynamicStyleContext) as DynamicStyle;
  const profile = useContext(ProfileContext) as Profile & {
    clubs?: { name: string }[];
  };
  // use the profile context

  const inputRef = useRef<HTMLDivElement>(null);

  const handleInput = (e: FormEvent<HTMLDivElement>) => {
    const text = e.currentTarget.innerText;
    setContent(text);
  };

  const highlightText = useCallback((text: string) => {
    const mentions = /@\w+/g;
    const hashtags = /#\w+/g;
    return text
      .replace(
        mentions,
        (match) =>
          `<span class="${dynamicStyles.background} bg-opacity-50 dark:bg-opacity-10 ${dynamicStyles.text} rounded-md p-1">${match}</span>`
      )
      .replace(
        hashtags,
        (match) =>
          `<span class="${dynamicStyles.background} bg-opacity-50 ${dynamicStyles.text} rounded-md p-1">${match}</span>`
      );
  }, []);

  useEffect(() => {
    if (inputRef.current) {
      const richContent = highlightText(content);
      // This effect syncs the innerHTML of the contentEditable div with the styled content
      inputRef.current!.innerHTML = richContent;
      const range = document.createRange();
      const sel = window.getSelection();
      range.selectNodeContents(inputRef.current);
      range.collapse(false);
      sel!.removeAllRanges();
      sel!.addRange(range);
    }
  }, [content, highlightText]);

  const postWithUserID = post.bind(null, user?.sub!, user?.org_id!);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    postWithUserID(formData);
    onDismiss();
  };

  const router = useRouter();
  const dialogRef = useRef<ElementRef<"dialog">>(null);

  useEffect(() => {
    if (!dialogRef.current?.open) {
      dialogRef.current?.showModal();
    }
  }, []);

  function onDismiss() {
    router.back();
  }

  return createPortal(
    <div className="fixed inset-0 dark:bg-white dark:bg-opacity-20 bg-black bg-opacity-50 items-center justify-center z-50">
      <dialog
        ref={dialogRef}
        className="relative w-1/2 h-1/4 rounded-md border-2 border-slate-100 dark:border-slate-600 p-8 dark:bg-slate-800"
      >
        {/* "X" button in the top-right corner */}
        <button
          type="button"
          className="absolute top-2 right-2 text-gray-500 hover:text-gray-700"
          onClick={onDismiss}
        >
          ×
        </button>

        <form onSubmit={handleSubmit} className="w-full h-full">
          <div>
            <ProfileMini user={profile} theme={dynamicStyles} />

            <p className="text-slate-400 text-sm py-2 space-x-16">
              via
              <select
                className="border border-gray-300 rounded-md text-slate-400 px-2 bg-white hover:border-gray-400 focus:outline-none appearance-none"
                name="clubName"
              >
                {profile!.clubs?.map((club) => (
                  <option key={club.name} value={club.name}>
                    {club.name}
                  </option>
                ))}
                <option>None</option>
              </select>
            </p>
            <div className="p-4 w-full h-full">
              <label className="flex w-full flex-col">
                <div
                  contentEditable
                  id="editableDiv"
                  className="flex-1 text-lg leading-loose rounded-md focus:outline-none resize-none dark:text-white"
                  onInput={handleInput}
                  ref={inputRef}
                  onFocus={() => {
                    if (inputRef.current) {
                      const range = document.createRange();
                      const sel = window.getSelection();
                      range.selectNodeContents(inputRef.current);
                      range.collapse(false);
                      sel!.removeAllRanges();
                      sel!.addRange(range);
                    }
                  }}
                ></div>
              </label>
              <input hidden value={content} name="post" />
            </div>
            <div className="flex space-x-4 items-center">
              <button
                type="submit"
                disabled={content.length === 0}
                className={
                  content.length !== 0
                    ? `${dynamicStyles.background} rounded-full text-white px-3`
                    : "bg-gray-300 rounded-full text-gray-500 px-3"
                }
              >
                Post
              </button>
              <button>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.75}
                  stroke="currentColor"
                  className={`size-6 ${dynamicStyles.text}`}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5m-13.5-9L12 3m0 0 4.5 4.5M12 3v13.5"
                  />
                </svg>
              </button>
            </div>
          </div>
        </form>
      </dialog>
    </div>,
    document.getElementById("modal-root")!
  );
}
