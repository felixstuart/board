"use client";
import { Profile } from "@prisma/client";
import { createContext, useEffect, useState } from "react";

export const ProfileContext = createContext({} as Profile | null);

export default function ProfileProvider({
  children,
  value,
}: {
  children: React.ReactNode;
  value: Profile | null;
}) {
  // create the dynamic style
  const [profile, setProfile] = useState({} as Profile | null);

  useEffect(() => {
    setProfile(value);
  }, [value]);

  return (
    <ProfileContext.Provider value={profile}>
      {children}
    </ProfileContext.Provider>
  );
}
