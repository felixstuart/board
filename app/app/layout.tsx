import { Tabs } from "@/components/tabs";
import { getSession } from "@auth0/nextjs-auth0";
import { getProfile, prisma } from "@/utils";
import { getDynamicStyle, generateDynamicStyles } from "@/dynamicstyleservice";
import ProfileMini from "@/components/profilemini";
import { redirect } from "next/dist/server/api-utils";
import DynamicStyleProvider, {
  DynamicStyleContext,
} from "@/app/dynamicstylecontext";
import ProfileProvider from "@/app/profilecontext";
import Link from "next/link";
import ComposeButton from "@/components/ComposeButton";

export default async function Layout({
  children,
  modal,
}: {
  children: React.ReactNode;
  modal: React.ReactNode;
}) {
  const session = await getSession();
  const user = session?.user;
  const profile = await getProfile(user?.sub);

  // dynamic styles
  const dynamicStyleTemplate = await getDynamicStyle(user?.org_id);
  const dynamicStyles = generateDynamicStyles(dynamicStyleTemplate);

  return (
    <div>
      <div className="grid grid-cols-4 divide-x divide-slate-200 dark:divide-slate-600 h-screen dark:bg-slate-800">
        <div className="h-screen">
          <div className="fixed w-1/4 p-4">
            <Tabs role="admin" dynamicStyles={dynamicStyles} />
            <div className="fixed bottom-0 py-4 flex items-center align-center space-x-4 justify-between w-1/4 p-4">
              <div className="float-left">
                {profile && (
                  <ProfileMini user={profile} theme={dynamicStyles} />
                )}
              </div>
              <div className="float-right pr-4">
              <ComposeButton dynamicStyles={dynamicStyles} />
              </div>
            </div>
          </div>
        </div>
        <div className="overflow-y-scroll col-span-2">
          <DynamicStyleProvider value={dynamicStyles}>
            <ProfileProvider value={profile}>
              {children}
              {modal}
            </ProfileProvider>
          </DynamicStyleProvider>
        </div>
        <div className="p-4">
          <div className="fixed w-1/4"></div>
        </div>
      </div>
    </div>
  );
}
