import { getSession } from "@auth0/nextjs-auth0";
import { redirect } from "next/navigation";
import { prisma, withOrganization } from "@/utils";
import { containsProfanity } from "@/lib/profanityList";
import { deletePost } from "@/app/actions/deletePost";
import { generateDynamicStyles, getDynamicStyle } from "@/dynamicstyleservice";

function StatusIndicator({ flagged, total }: { flagged: number; total: number }) {
  const pct = total === 0 ? 0 : flagged / total;
  let color: "green" | "amber" | "red" = "green";
  let label = "All clear";
  if (pct > 0.1) { color = "red"; label = "Action required"; }
  else if (pct > 0) { color = "amber"; label = "Needs attention"; }

  const ringClass = color === "green"
    ? "bg-green-500 ring-green-400/40"
    : color === "amber"
    ? "bg-amber-400 ring-amber-300/40"
    : "bg-red-500 ring-red-400/40";

  const textClass = color === "green"
    ? "text-green-700 bg-green-50 border-green-100"
    : color === "amber"
    ? "text-amber-700 bg-amber-50 border-amber-100"
    : "text-red-700 bg-red-50 border-red-100";

  return (
    <div className={`inline-flex items-center gap-2.5 px-4 py-2 rounded-full border text-sm font-medium ${textClass}`}>
      <span className={`w-2.5 h-2.5 rounded-full ring-4 ${ringClass}`} />
      {label}
      {total > 0 && (
        <span className="opacity-60 font-normal">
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
      <main className="p-8">
        <p className="text-slate-500">You don't have permission to view this page.</p>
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
    <main className="p-6 space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold text-slate-700 dark:text-slate-100 mb-3">Moderation</h1>
        <StatusIndicator flagged={flaggedPosts.length} total={posts.length} />
      </div>

      {posts.length === 0 && (
        <p className="text-slate-400 text-sm">No posts yet.</p>
      )}

      <div className="space-y-3">
        {posts.map((post) => {
          const isFlagged = flaggedIds.has(post.id);
          return (
            <div
              key={post.id}
              className={`rounded-xl border p-4 bg-white dark:bg-slate-800 ${
                isFlagged
                  ? "border-l-4 border-l-red-400 border-red-100 dark:border-red-800"
                  : "border-slate-100 dark:border-slate-700"
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <img
                      src={post.profile?.profileImageUrl}
                      className="w-6 h-6 rounded-full flex-shrink-0"
                    />
                    <span className="text-sm font-medium text-slate-700 dark:text-slate-200">
                      {post.profile?.username}
                    </span>
                    <span className={`text-xs ${dynamicStyles.text}`}>
                      @{post.profile?.handle}
                    </span>
                    {isFlagged && (
                      <span className="ml-auto flex items-center gap-1 text-xs text-red-500 font-medium">
                        <span className="w-1.5 h-1.5 rounded-full bg-red-500 ring-2 ring-red-300/40" />
                        Flagged
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-300 break-words">
                    {post.postData}
                  </p>
                  <p className="text-xs text-slate-400 mt-1">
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
                    className="flex-shrink-0 px-3 py-1.5 rounded-lg text-xs font-medium text-red-500 border border-red-100 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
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
