import { NextRequest, NextResponse } from "next/server";
import { bulgingVeinsRoute } from "@/lib/bulging-veins-release";

export function middleware(request: NextRequest) {
  const destination = bulgingVeinsRoute(request.nextUrl.pathname);
  if (destination === "deny") {
    return new NextResponse(null, {
      status: 404,
      headers: { "X-Robots-Tag": "noindex", "Cache-Control": "private, no-store" },
    });
  }
  if (destination === "next") return NextResponse.next();
  const url = request.nextUrl.clone();
  url.pathname = destination;
  return NextResponse.rewrite(url);
}

// Home and other site sections do not invoke this middleware. Old article responses
// still come from their unchanged static files, without an application render.
export const config = {
  matcher: ["/blog/:path*", "/sitemap.xml", "/release-hus1861/:path*", "/:path(.*%.*)"],
};
