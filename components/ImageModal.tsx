import React, { useState } from "react";

export function ImageModal({
  sizeHint,
  fileType,
  onClose,
}: {
  sizeHint: string;
  fileType: string;
  onClose: () => void;
}) {
  const [file, setFile] = React.useState<File | null>(null);
  const [draggingStyle, setDraggingStyle] = React.useState("bg-indigo-50");

  const handleDragEnter = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setDraggingStyle("bg-indigo-100");
  };

  const handleDragLeave = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setDraggingStyle("bg-indigo-50");
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setFile(file);
      console.log(file.name);
    }
  };

  const handleContinue = () => {
    console.log("no continue lmao");
  };
  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    const file = event.dataTransfer.files[0];
    if (file && file.type.startsWith("image/")) {
      setFile(file);
      console.log(file.name);
      setDraggingStyle("bg-indigo-200");
    }
  };

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setDraggingStyle("bg-indigo-50");
  };

  return (
    <div className="rounded-md bg-white p-4 border-2 border-slate-300 absolute z-100">
      <div>
        <button
          onClick={onClose}
          className="text-slate-500 hover:text-slate-800"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="size-6"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6 18 18 6M6 6l12 12"
            />
          </svg>
        </button>
      </div>
      <div
        className={
          "border border-dashed border-indigo-400 text-slate-600 text-center items-center justify-center p-32 rounded-md " +
          draggingStyle
        }
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
      >
        <h1 className="font-bold">Upload your Image</h1>
        {sizeHint && (
          <p className="text-sm font-light">{sizeHint} Recommended</p>
        )}
        {fileType && (
          <p className="text-sm font-light">Only {fileType} files</p>
        )}
        <div className="p-2">
          {!file ? (
            <div>
              <label
                htmlFor="file-upload"
                className="cursor-pointer bg-indigo-500 text-white px-4 py-2 rounded-md"
              >
                Choose file
              </label>
              <input
                id="file-upload"
                type="file"
                onChange={handleFileChange}
                accept="image/png, image/jpeg"
                className="hidden"
              />
            </div>
          ) : null}
        </div>
        {file && (
          <div className="items-center justify-center">
            <p className="text-sm font-light">File: {file.name}</p>
          </div>
        )}
      </div>
      <div className="w-full text-right">
        <button
          className="text-slate-500 hover:text-slate-700"
          onClick={handleContinue}
        >
          Continue
        </button>
      </div>
    </div>
  );
}
