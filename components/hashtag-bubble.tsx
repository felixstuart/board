import React from "react";
export function HashtagBubble({ hashtag }: { hashtag: string }) {
  return (
    <div className="w-min border border-chalk/30">
      <p className="whitespace-nowrap px-3 py-1.5 font-marginalia text-[0.6875rem] uppercase tracking-[0.14em] text-chalk/75">
        #{hashtag}
      </p>
    </div>
  );
}
