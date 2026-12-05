// app/api/protected/route.js
import { getRecentPosts } from "@/utils";
import { withApiAuth, getSession } from "@/lib/session";
import { NextResponse } from "next/server";

export const GET = withApiAuth(async function myApiRoute(req) {
  const res = new NextResponse();
  const session = await getSession(req, res);
  const user = session?.user;

  //   retrieve the recent posts for this user
  const posts = await getRecentPosts(user!.org_id);
  // send the posts back
  return NextResponse.json(posts);
});
