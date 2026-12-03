import { NextResponse, type NextRequest } from "next/server";

export const VISITED_COOKIE = "visited";
export const NEW_VISITOR_HEADER = "x-new-visitor";

export function middleware(req: NextRequest) {
  const isNew = !req.cookies.has(VISITED_COOKIE);

  // Always overwrite the header so a client can't spoof it to inflate the count.
  const headers = new Headers(req.headers);
  headers.set(NEW_VISITOR_HEADER, isNew ? "1" : "0");

  const res = NextResponse.next({ request: { headers } });
  if (isNew) {
    res.cookies.set(VISITED_COOKIE, "1", {
      maxAge: 60 * 60 * 24 * 365,
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
    });
  }
  return res;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|api/|favicon|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|css|js|mp3)$).*)"],
};
