import { getSession } from "@auth0/nextjs-auth0";
import { getProfile } from "@/utils";
import ProgressBar from "@/components/ProgressBar";

import {
  DynamicStyle,
  generateDynamicStyles,
  getDynamicStyle,
} from "@/dynamicstyleservice";
import Link from "next/link";

export default async function Layout({
  children,
  invite
}: {
  children: React.ReactNode;
  invite: React.ReactNode;
}) {
  // grab dynamic styles
  const session = await getSession();
  const user = session?.user;
  const profile = await getProfile(user?.sub);

  // dynamic styles
  const dynamicStyleTemplate = await getDynamicStyle(user?.org_id);
  const dynamicStyles = generateDynamicStyles(dynamicStyleTemplate);

  const progress = 5;
  return (
    <main className="flex flex-col h-full w-full justify-start">
      <div className="w-full p-4 flex justify-center">
        <ProgressBar progress={50} theme={dynamicStyles} />
      </div>
      <div className="flex flex-grow items-center justify-center">
        {children}
        <Link href="/invite">Open modal</Link>
        {invite}
      </div>
    </main>
  );
}
