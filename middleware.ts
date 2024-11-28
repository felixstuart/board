import { withMiddlewareAuthRequired } from "@auth0/nextjs-auth0/edge";

// export default withMiddlewareAuthRequired();


import { NextResponse } from 'next/server';
import { send } from "process";

export const config = {
  matcher: ["/app/:path*", "/api/profile/:userid*"],
};
