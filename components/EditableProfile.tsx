"use client";
import { Profile } from "@prisma/client";
import { useState, useEffect } from "react";

export default function EditableProfile({
  handleSave,
  profile,
}: {
  handleSave: Function;
  profile: Profile;
}): React.ReactNode {
  const [username, setUsername] = useState(profile.username);
  useEffect(() => {
    handleSave(username);
  }, [username]);
  return (
    <div>
      <div className="pb-4">
        <img src={profile?.backgroundImageUrl} className="w-full h-3/4" />
        <div className="flex flex-col p-8 -mt-12 flex-nowrap align-center">
          <img
            src={profile?.profileImageUrl}
            className="w-24 h-24 rounded-full border-2 border-white"
          />
          <div>
            <div className="float-left">
              <input
                className="text-4xl text-bold-2 text-slate-600 dark:text-slate-50"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              ></input>
              <p className="text-gray-400 text-sm capitalize">{profile.role}</p>
              <p className="text-sm text-indigo-600">@{profile.handle}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
