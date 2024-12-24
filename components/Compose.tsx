// "use client";

// import React, { FormEvent, useEffect, useRef, useState } from "react";
// import { createPortal } from "react-dom";

// export default function ComposeModal() {
//   // Mock data for standalone usage
//   const mockDynamicStyles = {
//     background: "bg-blue-500",
//     text: "text-white",
//   };

//   const mockProfile = {
//     id: "1",
//     name: "John Doe",
//     image: "https://via.placeholder.com/150",
//     clubs: [
//       { name: "Club Alpha" },
//       { name: "Club Beta" },
//       { name: "Club Gamma" },
//     ],
//   };

//   const [content, setContent] = useState("");
//   const inputRef = useRef<HTMLDivElement>(null);
//   const dialogRef = useRef<HTMLDialogElement>(null);

//   const handleInput = (e: FormEvent<HTMLDivElement>) => {
//     const text = e.currentTarget.innerText;
//     setContent(text);
//   };

//   const highlightText = (text: string) => {
//     const mentions = /@\w+/g;
//     const hashtags = /#\w+/g;
//     return text
//       .replace(
//         mentions,
//         (match) =>
//           `<span class="${mockDynamicStyles.background} bg-opacity-50 ${mockDynamicStyles.text} rounded-md p-1">${match}</span>`
//       )
//       .replace(
//         hashtags,
//         (match) =>
//           `<span class="${mockDynamicStyles.background} bg-opacity-50 ${mockDynamicStyles.text} rounded-md p-1">${match}</span>`
//       );
//   };

//   useEffect(() => {
//     if (inputRef.current) {
//       const richContent = highlightText(content);
//       inputRef.current.innerHTML = richContent;
//       const range = document.createRange();
//       const sel = window.getSelection();
//       range.selectNodeContents(inputRef.current);
//       range.collapse(false);
//       sel?.removeAllRanges();
//       sel?.addRange(range);
//     }
//   }, [content]);

//   useEffect(() => {
//     if (dialogRef.current && !dialogRef.current.open) {
//       dialogRef.current.showModal();
//     }
//   }, []);

//   function onDismiss() {
//     if (dialogRef.current) {
//       dialogRef.current.close();
//     }
//   }

//   return createPortal(
//     <div className="fixed inset-0 bg-black bg-opacity-50 items-center justify-center z-50">
//       <dialog
//         ref={dialogRef}
//         onClose={onDismiss}
//         className="w-1/2 min-h-1/4 rounded-md border-2 border-slate-100 dark:border-slate-600 p-8"
//       >
//         <form
//           action="#"
//           onSubmit={(e) => {
//             e.preventDefault();
//             console.log("Posting content:", content);
//             onDismiss();
//           }}
//         >
//           <div>
//             <div className="flex items-center space-x-4 mb-4">
//               <img
//                 src={mockProfile.image}
//                 alt={mockProfile.name}
//                 className="w-10 h-10 rounded-full"
//               />
//               <div>
//                 <p className="font-semibold">{mockProfile.name}</p>
//               </div>
//             </div>
//             <p className="text-slate-400 text-sm mb-4">
//               via
//               <select
//                 className="ml-2 border border-gray-300 rounded-md text-slate-400 px-2 bg-white hover:border-gray-400 focus:outline-none appearance-none"
//                 name="clubName"
//               >
//                 {profile!.clubs?.map((club) => (
//                   <option key={club.name} value={club.name}>
//                     {club.name}
//                   </option>
//                 ))}
//                 <option>None</option>
//               </select>
//             </p>

//             <div className="w-full h-full">
//               <label className="flex w-full flex-col">
//                 <div
//                   contentEditable
//                   id="editableDiv"
//                   className="flex-1 text-lg leading-loose rounded-md focus:outline-none resize-none dark:text-white"
//                   onInput={handleInput}
//                   ref={inputRef}
//                   onFocus={() => {
//                     if (inputRef.current) {
//                       const range = document.createRange();
//                       const sel = window.getSelection();
//                       range.selectNodeContents(inputRef.current);
//                       range.collapse(false);
//                       sel?.removeAllRanges();
//                       sel?.addRange(range);
//                     }
//                   }}
//                 ></div>
//               </label>
//               <input hidden value={content} name="post" />
//             </div>
//             <button
//               type="submit"
//               className={`${mockDynamicStyles.background} rounded-full text-white px-3 mt-4`}
//             >
//               Post
//             </button>
//           </div>
//         </form>
//       </dialog>
//     </div>,
//     document.getElementById("modal-root")!
//   );
// }
