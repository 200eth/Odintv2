import { NextRequest } from "next/server";

const ALLOWED_HOSTS = new Set(["images.unsplash.com", "images.pexels.com", "www.pexels.com"]);

export async function GET(request: NextRequest) {
  const src = request.nextUrl.searchParams.get("src");
  if (!src) return new Response("Missing src", { status: 400 });
  let url: URL;
  try {
    url = new URL(src);
  } catch {
    return new Response("Invalid src", { status: 400 });
  }
  if (!ALLOWED_HOSTS.has(url.hostname)) return new Response("Host not allowed", { status: 403 });
  const res = await fetch(url.toString(), { cache: "force-cache" });
  if (!res.ok) return new Response("Upstream error", { status: 502 });
  const contentType = res.headers.get("content-type") || "image/jpeg";
  const body = await res.arrayBuffer();
  return new Response(body, {
    headers: {
      "Content-Type": contentType,
      "Cache-Control": "public, max-age=3600, immutable",
    },
  });
}

