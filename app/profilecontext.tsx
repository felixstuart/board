"use client";
import { Profile } from "@prisma/client";
import { createContext } from "react";

export const ProfileContext = createContext({} as Profile | null);

export default function ProfileProvider({
  children,
  value,
}: {
  children: React.ReactNode;
  value: Profile | null;
}) {
  // Provide the profile on the very first render (no effect), so children that
  // derive initial state from it, like LikeButton, see the signed-in user.
  return <ProfileContext.Provider value={value}>{children}</ProfileContext.Provider>;
}
