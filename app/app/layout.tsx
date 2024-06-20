import Link from "next/link";
import { Tabs } from "@/components/tabs";
import { withPageAuthRequired, getSession } from "@auth0/nextjs-auth0";
import { getProfile } from "@/utils";
import ProfileMini from "@/components/profilemini";

export default withPageAuthRequired(
  async function Layout({ children }: { children: React.ReactNode }) {
    const session = await getSession();
    const user = session?.user;
    const profile = await getProfile(user?.sub);
    return (
      <div className="grid grid-cols-4 divide-x divide-slate-200 dark:divide-slate-600 h-screen dark:bg-slate-800">
        <div className="h-screen">
          <div className="fixed w-1/4 p-4">
            <Tabs role="admin" />
            <div className="fixed bottom-0 py-4">
              <ProfileMini user={profile} />
            </div>
          </div>
        </div>

        <div className="overflow-scroll-y col-span-2">{children}</div>

        <div className="p-4">
          <div className="fixed w-1/4"></div>
        </div>
      </div>
    );
  },
  { returnTo: "/" }
);
