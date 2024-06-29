import Link from "next/link";
import React from "react";

export const processPostContent = (postContent: string) => {
  // Use a single regex to match any special character
  const specialCharsRegex = /[@,./?!;:'"]/;

  // Split the post into an array of strings by spaces
  const postArr = postContent.split(" ");

  // Process each string in the array
  const processedPost = postArr.map((str, index) => {
    // Check for hashtags and special characters in one go
    if (str.startsWith("#") && specialCharsRegex.test(str)) {
      // Split the string at the first occurrence of a special character
      const firstSpecialCharIndex = str.search(specialCharsRegex);
      const hashtag = str.substring(0, firstSpecialCharIndex);
      const rest = str.substring(firstSpecialCharIndex);

      // Return the hashtag part and the rest separately
      return (
        <React.Fragment key={index}>
          <span className="text-indigo-500">{hashtag}</span>
          {rest + " "}
        </React.Fragment>
      );
    } else {
      // Return non-hashtag strings or hashtags without special characters as is
      return str + " ";
    }
  });

  // Return the processed post
  return processedPost;
};
