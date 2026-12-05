"use client";
import { Profile } from "@prisma/client";
import { useState, useRef } from "react";
import { updateProfile } from "@/app/actions/updateProfile";
import { DynamicStyle } from "@/dynamicstyleservice";

async function uploadImage(file: File): Promise<string> {
  const response = await fetch(
    process.env.NEXT_PUBLIC_BASE_URL + "/api/media/upload",
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ filename: file.name, contentType: file.type }),
    }
  );
  if (!response.ok) throw new Error("Failed to get upload URL");
  const { url, fields, id } = await response.json();

  const formData = new FormData();
  Object.entries(fields).forEach(([key, value]) =>
    formData.append(key, value as string)
  );
  formData.append("file", file);

  const uploadResponse = await fetch(url, { method: "POST", body: formData });
  if (!uploadResponse.ok) throw new Error("Upload failed");

  return `${process.env.NEXT_PUBLIC_BASE_URL}/api/media/fetch/${id}`;
}

export default function EditableProfile({
  profile,
  isMe,
  theme,
}: {
  profile: Profile;
  isMe: boolean;
  theme?: DynamicStyle;
}): React.ReactNode {
  const [editing, setEditing] = useState(false);
  const [username, setUsername] = useState(profile.username);
  const [profileImageUrl, setProfileImageUrl] = useState(
    profile.profileImageUrl
  );
  const [backgroundImageUrl, setBackgroundImageUrl] = useState(
    profile.backgroundImageUrl
  );
  const [saving, setSaving] = useState(false);

  const profileInputRef = useRef<HTMLInputElement>(null);
  const backgroundInputRef = useRef<HTMLInputElement>(null);

  const handleImageChange = async (
    file: File,
    setter: (url: string) => void
  ) => {
    const url = await uploadImage(file);
    setter(url);
  };

  const handleSave = async () => {
    setSaving(true);
    await updateProfile(profile.cognitoId, {
      username,
      profileImageUrl,
      backgroundImageUrl,
    });
    setSaving(false);
    setEditing(false);
  };

  const handleCancel = () => {
    setUsername(profile.username);
    setProfileImageUrl(profile.profileImageUrl);
    setBackgroundImageUrl(profile.backgroundImageUrl);
    setEditing(false);
  };

  return (
    <div className="pb-4">
      {/* Background image */}
      <div className="relative">
        <img src={backgroundImageUrl} className="w-full h-40 object-cover" />
        {editing && (
          <>
            <button
              type="button"
              onClick={() => backgroundInputRef.current?.click()}
              className="absolute inset-0 flex items-center justify-center bg-black/40 text-white text-sm font-medium"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="size-6 mr-1"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6.827 6.175A2.31 2.31 0 0 1 5.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 0 0-1.134-.175 2.31 2.31 0 0 1-1.64-1.055l-.822-1.316a2.192 2.192 0 0 0-1.736-1.039 48.774 48.774 0 0 0-5.232 0 2.192 2.192 0 0 0-1.736 1.039l-.821 1.316Z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M16.5 12.75a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0ZM18.75 10.5h.008v.008h-.008V10.5Z"
                />
              </svg>
              Change cover
            </button>
            <input
              ref={backgroundInputRef}
              type="file"
              accept="image/png,image/jpeg"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) handleImageChange(file, setBackgroundImageUrl);
              }}
            />
          </>
        )}
      </div>

      <div className="-mt-12 flex flex-col flex-nowrap px-6 py-8">
        {/* Profile image */}
        <div className="relative w-24 h-24">
          <img
            src={profileImageUrl}
            className="h-24 w-24 border-2 border-manila object-cover"
          />
          {editing && (
            <>
              <button
                type="button"
                onClick={() => profileInputRef.current?.click()}
                className="absolute inset-0 flex items-center justify-center bg-chalk/60 text-manila"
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
                    d="M6.827 6.175A2.31 2.31 0 0 1 5.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 0 0-1.134-.175 2.31 2.31 0 0 1-1.64-1.055l-.822-1.316a2.192 2.192 0 0 0-1.736-1.039 48.774 48.774 0 0 0-5.232 0 2.192 2.192 0 0 0-1.736 1.039l-.821 1.316Z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M16.5 12.75a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0ZM18.75 10.5h.008v.008h-.008V10.5Z"
                  />
                </svg>
              </button>
              <input
                ref={profileInputRef}
                type="file"
                accept="image/png,image/jpeg"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) handleImageChange(file, setProfileImageUrl);
                }}
              />
            </>
          )}
        </div>

        {/* Name / handle / actions */}
        <div className="mt-2 flex items-start justify-between gap-4">
          <div className="min-w-0 flex-1">
            {editing ? (
              <input
                aria-label="Display name"
                className="w-full min-w-0 border-b border-chalk/30 bg-transparent font-display text-4xl font-black tracking-[-0.03em] text-chalk focus:border-ditto focus:outline-none"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            ) : (
              <h1
                className="font-display text-4xl font-black tracking-[-0.03em] text-chalk"
                data-testid="account-name"
              >
                {username}
              </h1>
            )}
            <p className="font-marginalia text-[0.6875rem] uppercase tracking-[0.18em] text-chalk/70">{profile.role}</p>
            <p className={`font-marginalia text-[0.6875rem] uppercase tracking-[0.14em] ${theme?.text ?? "text-indigo-600"}`}>
              @{profile.handle}
            </p>
          </div>

          {isMe && (
            <div className="flex flex-shrink-0 space-x-2">
              {editing ? (
                <>
                  <button
                    type="button"
                    onClick={handleSave}
                    disabled={saving}
                    className={`px-4 py-2 font-marginalia text-[0.6875rem] uppercase tracking-[0.16em] text-white ${theme?.background ?? "bg-indigo-500"} disabled:opacity-50`}
                  >
                    {saving ? "Saving…" : "Save"}
                  </button>
                  <button
                    type="button"
                    onClick={handleCancel}
                    className="border border-chalk/30 px-4 py-2 font-marginalia text-[0.6875rem] uppercase tracking-[0.16em] text-chalk/70 transition-colors hover:border-chalk"
                  >
                    Cancel
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => setEditing(true)}
                  className="flex items-center gap-2 border border-chalk/30 px-3 py-2 font-marginalia text-[0.6875rem] uppercase tracking-[0.16em] text-chalk/80 transition-colors hover:border-ditto hover:text-ditto"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                    className="size-4"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10"
                    />
                  </svg>
                  Edit profile
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
