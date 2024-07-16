"use client";

import React, { useState, useEffect, useRef, FormEvent } from "react";
import type { DynamicStyle } from "@/dynamicstyleservice";

export default function HighlightMentions(
  theme: DynamicStyle,
  content: string,
  handleChange: (text: string) => void
) {
  const inputRef = useRef<HTMLDivElement>(null);

  const handleInput = (e: FormEvent<HTMLDivElement>) => {
    const text = e.currentTarget.innerText;
    handleChange(text);
  };

  const highlightText = (text: string) => {
    const mentions = /@\w+/g;
    const hashtags = /#\w+/g;
    return text
      .replace(
        mentions,
        (match) =>
          `<span class="${theme.background} bg-opacity-50 ${theme.text} rounded-md p-1">${match}</span>`
      )
      .replace(
        hashtags,
        (match) =>
          `<span class="${theme.background} bg-opacity-50 ${theme.text} rounded-md p-1">${match}</span>`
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

  return (
    <div
      contentEditable
      id="editableDiv"
      className="flex-1 text-lg leading-loose rounded-md focus:outline-none resize-none"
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
  );
}
