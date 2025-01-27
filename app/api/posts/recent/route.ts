// app/api/protected/route.js
import { getRecentPosts } from "@/utils";
import { withApiAuthRequired, getSession } from "@auth0/nextjs-auth0";
import { NextResponse } from "next/server";

export const GET = withApiAuthRequired(async function myApiRoute(req) {
  const res = new NextResponse();
  const session = await getSession(req, res);
  const user = session?.user;

  //   retrieve the recent posts for this user
  const posts = await getRecentPosts(user!.org_id);
  // send the posts back
  return NextResponse.json(posts);
});
