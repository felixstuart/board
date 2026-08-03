import { getSession } from "@auth0/nextjs-auth0";
import { redirect } from "next/navigation";
import { prisma, withOrganization } from "@/utils";
import { containsProfanity } from "@/lib/profanityList";
import { deletePost } from "@/app/actions/deletePost";
import { generateDynamicStyles, getDynamicStyle } from "@/dynamicstyleservice";
import PageHeading from "@/components/PageHeading";

function StatusIndicator({ flagged, total }: { flagged: number; total: number }) {
  const pct = total === 0 ? 0 : flagged / total;
  let color: "green" | "amber" | "red" = "green";
  let label = "All clear";
  if (pct > 0.1) { color = "red"; label = "Action required"; }
  else if (pct > 0) { color = "amber"; label = "Needs attention"; }

  // Chalk for calm, grading orange for anything that wants a teacher's eye.
  const dotClass = color === "green" ? "bg-chalk/45" : "bg-grade";
  const textClass =
    color === "green"
      ? "border-chalk/30 text-chalk/70"
      : "border-grade text-grade";

  return (
    <div
      className={`inline-flex items-center gap-2.5 border px-4 py-2 font-marginalia text-[0.6875rem] uppercase tracking-[0.16em] ${textClass}`}
    >
      <span className={`h-2 w-2 flex-shrink-0 ${dotClass}`} />
      {label}
      {total > 0 && (
        <span className="tabular-nums opacity-70">
          — {flagged} of {total} post{total !== 1 ? "s" : ""} flagged
        </span>
      )}
    </div>
  );
}

export default async function ModeratePage() {
  const session = await getSession();
  const user = session?.user;
  if (!user?.org_id) redirect("/api/auth/login");

  // Role gate: teacher or admin only
  const profile = await prisma.profile.findUnique({ where: { cognitoId: user.sub } });
  if (!profile || (profile.role !== "admin" && profile.role !== "teacher")) {
    return (
      <main className="px-6 py-10">
        <p className="font-plex text-[0.95rem] text-chalk/65">
          Moderation is for teachers and admins. Your account is neither.
        </p>
      </main>
    );
  }

  const orgPrisma = withOrganization(prisma, user.org_id);
  const posts = await orgPrisma.post.findMany({
    include: { profile: true, likedBy: true },
    orderBy: { createdAt: "desc" },
  });

  const dynamicStyleTemplate = await getDynamicStyle(user.org_id);
  const dynamicStyles = generateDynamicStyles(dynamicStyleTemplate);

  const flaggedPosts = posts.filter((p) => containsProfanity(p.postData));
  const flaggedIds = new Set(flaggedPosts.map((p) => p.id));

  return (
    <main>
      <PageHeading
        eyebrow="§ Moderation"
        title="Every post, newest first."
        subtitle="Board flags posts against the profanity list. It does not delete anything on its own — that call is yours."
      />
      <div className="px-6 py-6">
        <StatusIndicator flagged={flaggedPosts.length} total={posts.length} />
      </div>

      {posts.length === 0 && (
        <p className="px-6 pb-10 font-plex text-[0.95rem] text-chalk/55">
          No posts yet.
        </p>
      )}

      <div className="space-y-3 px-6 pb-10">
        {posts.map((post) => {
          const isFlagged = flaggedIds.has(post.id);
          return (
            <div
              key={post.id}
              className={`border bg-manila-deep/40 p-5 ${
                isFlagged
                  ? "border-chalk/25 border-l-2 border-l-grade"
                  : "border-chalk/25"
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0 flex-1">
                  <div className="mb-2 flex items-center gap-2">
                    <img
                      src={post.profile?.profileImageUrl}
                      alt=""
                      className="h-6 w-6 flex-shrink-0 border border-chalk/25 object-cover"
                    />
                    <span className="font-plex text-[0.9rem] font-medium text-chalk">
                      {post.profile?.username}
                    </span>
                    <span
                      className={`font-marginalia text-[0.6875rem] uppercase tracking-[0.14em] ${dynamicStyles.text}`}
                    >
                      @{post.profile?.handle}
                    </span>
                    {isFlagged && (
                      <span className="ml-auto flex items-center gap-1.5 font-marginalia text-[0.6875rem] uppercase tracking-[0.16em] text-grade">
                        <span className="h-1.5 w-1.5 bg-grade" />
                        Flagged
                      </span>
                    )}
                  </div>
                  <p className="break-words font-plex text-[0.95rem] leading-[1.55] text-chalk/85">
                    {post.postData}
                  </p>
                  <p className="mt-2 font-marginalia text-[0.6875rem] uppercase tracking-[0.14em] text-chalk/45">
                    {new Date(post.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                  </p>
                </div>
                <form
                  action={async () => {
                    "use server";
                    await deletePost(post.id);
                  }}
                >
                  <button
                    type="submit"
                    className="flex-shrink-0 border border-chalk/30 px-3.5 py-1.5 font-marginalia text-[0.6875rem] uppercase tracking-[0.14em] text-chalk/65 transition-colors hover:border-grade hover:text-grade"
                  >
                    Delete
                  </button>
                </form>
              </div>
            </div>
          );
        })}
      </div>
    </main>
  );
}
