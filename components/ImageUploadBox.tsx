import React from "react";

export function ImageUploadBox({
  sizeHint,
  fileType,
}: {
  sizeHint: string;
  fileType: string;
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
      {sizeHint && <p className="text-sm font-light">{sizeHint} Recommended</p>}
      {fileType && <p className="text-sm font-light">Only {fileType} files</p>}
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
  );
}
