import { HashtagBubble } from "./hashtag-bubble";
import React from "react";

interface HashtagGroupProps {
  hashtags: string[];
}

export function HashtagGroup({ hashtags }: HashtagGroupProps): React.JSX.Element {
  return (
    <div className="flex flex-wrap gap-1 items-center">
      {hashtags.map((hashtag) => (
        <HashtagBubble hashtag={hashtag} key={hashtag}/>
      ))}
    </div>
  );
}
