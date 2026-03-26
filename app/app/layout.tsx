import { Tabs } from "@/components/tabs";
import { getSession } from "@auth0/nextjs-auth0";
import { getProfile, prisma } from "@/utils";
import { getDynamicStyle, generateDynamicStyles } from "@/dynamicstyleservice";
import ProfileMini from "@/components/profilemini";
import { redirect } from "next/navigation";
import DynamicStyleProvider, {
  DynamicStyleContext,
} from "@/app/dynamicstylecontext";
import ProfileProvider from "@/app/profilecontext";
import Link from "next/link";
import ComposeButton from "@/components/ComposeButton";
import RSSCalendar from "@/components/RSSCalendar";

export default async function Layout({
  children,
  modal,
}: {
  children: React.ReactNode;
  modal: React.ReactNode;
}) {
  const session = await getSession();
  const user = session?.user;

  // Email-domain auto-join: if user has no org_id, find their org by email domain
  // and redirect them to a org-scoped login so Auth0 attaches the org claim.
  if (user && !user.org_id && user.email) {
    const emailDomain = user.email.split("@")[1];
    const matchingOrg = await prisma.organization.findFirst({
      where: { emailDomain },
    });
    if (matchingOrg) {
      redirect(
        `/api/auth/login?organization=${matchingOrg.auth0Id}&returnTo=/app`
      );
    } else {
      redirect("/no-org");
    }
  }

  // Auto-create profile on first login if user is in an org but has no profile yet
  let profile = await getProfile(user?.sub);
  console.log("Creating profile for user", user?.sub, "org", user?.org_id);

  if (!profile && user?.org_id && user?.sub) {
    profile = await prisma.profile.create({
      data: {
        cognitoId: user.sub,
        username: user.nickname ?? user.name ?? "New User",
        handle: user.email.replace(/[^a-z0-9]/gi, "").slice(0, 20),
        orgId: user.org_id,
      },
    });
  }

  // dynamic styles
  const dynamicStyleTemplate = await getDynamicStyle(user?.org_id);
  const dynamicStyles = generateDynamicStyles(dynamicStyleTemplate);
  console.log("Dynamic styles for org", user?.org_id, dynamicStyles);

  return (
    <div>
      <div className="grid grid-cols-4 divide-x divide-slate-200 dark:divide-slate-600 h-screen dark:bg-slate-800">
        <div className="h-screen">
          <div className="fixed w-1/4 p-4">
            <Tabs role={profile?.role ?? "student"} dynamicStyles={dynamicStyles} />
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
          <div className="fixed w-1/4 space-y-4 pr-4">
            <RSSCalendar orgId={user?.org_id} />
          </div>
        </div>
      </div>
    </div>
  );
}
