"use client";
import React, {
  FormEvent,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import {
  DynamicStyle,
} from "@/dynamicstyleservice";
import RichTyping from "@/components/RichTyping";
import ProfileMini from "@/components/profilemini";
import { Profile } from "@prisma/client";
import { DynamicStyleContext } from "@/app/dynamicstylecontext";
import { ProfileContext } from "@/app/profilecontext";
import post from "@/app/app/compose/post";
import { useRouter } from "next/navigation";

export default function Create() {
  const [content, setContent] = useState("");

  const formRef = useRef<HTMLFormElement>(null);

  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [posting, setPosting] = useState(false);

  const [photoId, setPhotoId] = useState<string | null>(null);

  const dynamicStyles = useContext(DynamicStyleContext) as DynamicStyle;
  const profile = useContext(ProfileContext) as Profile;
  // use the profile context

  const inputRef = useRef<HTMLDivElement>(null);

  const handleInput = (e: FormEvent<HTMLDivElement>) => {
    const text = e.currentTarget.innerText;
    setContent(text);
  };

  const highlightText = (text: string) => {
    const mentions = /@\w+/g;
    const hashtags = /#\w+/g;
    const images =
      /\?img:[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/g;
    return text
      .replace(
        mentions,
        (match) =>
          `<span class="${dynamicStyles.background} bg-opacity-15 ${dynamicStyles.text} px-1">${match}</span>`
      )
      .replace(
        hashtags,
        (match) =>
          `<span class="${dynamicStyles.background} bg-opacity-15 ${dynamicStyles.text} px-1">${match}</span>`
      )
      .replace(
        images,
        (match) =>
          // image previews are beyond current scope, just need to add the text but hide it.
          // this is a good implementation of the image preview
          // `<img src="${process.env.NEXT_PUBLIC_BASE_URL}/api/media/fetch/${match.slice(5)}" class="rounded-md" />`
          `<span class="hidden">${match}</span>`
      );
  };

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
  }, [content]);

  const handleFileSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!file) {
      return;
    }

    setUploading(true);

    const response = await fetch(
      process.env.NEXT_PUBLIC_BASE_URL + "/api/media/upload",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ filename: file.name, contentType: file.type }),
      }
    );

    if (response.ok) {
      const { url, fields, id } = await response.json();

      const formData = new FormData();
      Object.entries(fields).forEach(([key, value]) => {
        formData.append(key, value as string);
      });
      formData.append("file", file);

      setPhotoId(id);

      const uploadResponse = await fetch(url, {
        method: "POST",
        body: formData,
      });

      if (uploadResponse.ok) {
        return id;
      }
    }
    setUploading(false);
  };

  const postWithUserID = post.bind(null, profile?.cognitoId!, profile?.orgId!);
  const router = useRouter();
  if (!profile) return null;

  const handleFormSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Upload first: handleFileSubmit resolves to the new media id (or
    // undefined when there is no attachment) and that id is what gets
    // appended to the post body.
    const id = await handleFileSubmit(e);

    const formData = new FormData(formRef.current!);
    if (id) {
      // Ensure at least a space or newline before ?img:
      const separator =
        content.endsWith(" ") || content.endsWith("\n") ? "" : " ";
      const updatedContent = `${content}${separator}?img:${id}`;
      setContent(updatedContent);
      formData.set("post", updatedContent);
    }

    const posted = await postWithUserID(formData);
    setContent("");
    // Show the new post on the author's profile (the home feed only lists
    // people you follow).
    if (posted) router.push(`/app/${profile.handle}`);
  };

  return (
    <form
      onSubmit={(e) => {
        handleFormSubmit(e);
      }}
      ref={formRef}
    >
      <div className="m-6 border border-chalk/25 bg-manila-deep/40 p-8">
        <ProfileMini user={profile} theme={dynamicStyles} />
        <div className="p-4">
          <label className="flex w-full flex-col">
            <div
              contentEditable
              id="editableDiv"
              className="flex-1 resize-none font-plex text-lg leading-loose text-chalk focus:outline-none"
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
              disabled={content.length === 0 || posting}
              className={
                content.length !== 0 && !posting
                  ? `${dynamicStyles.background} px-6 py-2.5 font-marginalia text-[0.6875rem] uppercase tracking-[0.18em] text-white transition-opacity hover:opacity-90`
                  : "bg-chalk/20 px-6 py-2.5 font-marginalia text-[0.6875rem] uppercase tracking-[0.18em] text-chalk/65"
              }
            >
              {posting ? "Posting..." : "Post"}
            </button>
          {/* upload button & graphics */}
          <input
            id="file"
            type="file"
            accept="image/png, image/jpeg"
            hidden
            onChange={(e) => {
              const files = e.target.files;
              if (files) {
                setFile(files[0]);
              }
            }}
          />
          <label htmlFor="file" className="cursor-pointer">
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
          </label>
          <div>{file ? <p>{file.name}</p> : null}</div>
        </div>
      </div>
    </form>
  );
}
