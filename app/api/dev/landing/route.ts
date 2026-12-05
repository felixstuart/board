// Backs the landing page editor. Exists only under `next dev`, and only answers
// requests from this machine: it writes to source files.

import { NextRequest, NextResponse } from "next/server";

const LOCAL_HOSTS = new Set(["localhost", "127.0.0.1", "[::1]"]);

function allowed(req: NextRequest) {
  if (process.env.NODE_ENV !== "development") return false;
  const host = (req.headers.get("host") ?? "").replace(/:\d+$/, "");
  if (!LOCAL_HOSTS.has(host)) return false;
  const origin = req.headers.get("origin");
  if (origin) {
    try {
      if (new URL(origin).host !== req.headers.get("host")) return false;
    } catch {
      return false;
    }
  }
  return true;
}

export async function POST(req: NextRequest) {
  if (!allowed(req)) return new NextResponse(null, { status: 404 });

  const { editText, deleteElement, undo } = await import("@/lib/dev/landing-source");
  const body = await req.json().catch(() => null);
  if (!body || typeof body.op !== "string") {
    return NextResponse.json({ ok: false, error: "Bad request." }, { status: 400 });
  }

  try {
    if (body.op === "text") {
      return NextResponse.json(editText(String(body.before), String(body.after), Number(body.occurrence) || 0, Number(body.count) || 0));
    }
    if (body.op === "delete") {
      return NextResponse.json(
        deleteElement({
          tag: String(body.tag),
          className: String(body.className ?? ""),
          text: String(body.text ?? ""),
          occurrence: Number(body.occurrence) || 0,
          count: Number(body.count) || 0,
        })
      );
    }
    if (body.op === "undo") return NextResponse.json(undo());
  } catch (e) {
    return NextResponse.json({ ok: false, error: (e as Error).message }, { status: 500 });
  }
  return NextResponse.json({ ok: false, error: "Unknown operation." }, { status: 400 });
}
