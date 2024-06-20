import React from "react";
export function HashtagBubble({ hashtag }: { hashtag: string }) {
  return (
    <div className="rounded-full border-2 border-indigo-400 w-min">
      <p className="px-4 py-2 text-indigo-400">#{hashtag}</p>
    </div>
  );
}
