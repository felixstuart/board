import { Tabs } from "@/components/tabs";
import { DEMO_MODE, getSession } from "@/lib/session";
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
import DemoBar from "@/components/DemoBar";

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
  let profile = user?.sub ? await getProfile(user.sub) : null;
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
    <div className="bg-manila font-plex text-chalk antialiased selection:bg-ditto selection:text-manila">
      <div className="grid h-screen grid-cols-4 divide-x divide-chalk/20">
        {/* Left rail: one fixed flex column, so the profile row sits on the
            bottom with real margin instead of being pinned flush to it. */}
        <div className="h-screen">
          <div
            className={`fixed left-0 top-0 flex h-screen w-1/4 flex-col px-6 pt-7 ${DEMO_MODE ? "pb-24" : "pb-7"}`}
          >
            <Link href="/app" className="mb-8 flex items-center gap-2.5 px-4">
              <span className="h-3.5 w-3.5 bg-ditto" />
              <span className="font-display text-lg font-black uppercase tracking-[-0.02em] text-chalk">
                Board
              </span>
            </Link>
            <div className="min-h-0 flex-1 overflow-y-auto">
              <Tabs
                role={profile?.role ?? "student"}
                dynamicStyles={dynamicStyles}
              />
            </div>
            {/* Stacked, not side by side: the rail is ~360px and the two
                never fit on one line without crushing the handle. */}
            <div className="mt-8 space-y-5 border-t border-chalk/20 px-4 pt-6">
              {profile && <ProfileMini user={profile} theme={dynamicStyles} />}
              <ComposeButton dynamicStyles={dynamicStyles} />
            </div>
          </div>
        </div>
        <div className="col-span-2 overflow-y-scroll">
          <DynamicStyleProvider value={dynamicStyles}>
            <ProfileProvider value={profile}>
              {children}
              {modal}
              {/* Keep the last thing on the page (e.g. Save) clear of the demo bar. */}
              {DEMO_MODE && <div className="h-24" aria-hidden />}
            </ProfileProvider>
          </DynamicStyleProvider>
        </div>
        <div>
          <div className="fixed w-1/4 space-y-4 px-6 py-7 pr-10">
            <RSSCalendar orgId={user?.org_id} />
          </div>
        </div>
      </div>
      <DemoBar role={profile?.role} />
    </div>
  );
}
