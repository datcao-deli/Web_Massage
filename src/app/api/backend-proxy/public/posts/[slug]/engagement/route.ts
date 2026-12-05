import { NextResponse } from "next/server";
import { getInitialLikes, proxyUpstream } from "@/lib/server-store";

export async function GET(
  _request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const upstream = await proxyUpstream(
    `/public/posts/${encodeURIComponent(slug)}/engagement`
  );
  if (upstream && upstream.ok) {
    return NextResponse.json(await upstream.json());
  }

  return NextResponse.json({
    success: true,
    data: {
      likes: getInitialLikes(slug),
      liked: false,
    },
  });
}
