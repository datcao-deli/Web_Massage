import { NextRequest, NextResponse } from "next/server";
import { getInitialLikes, postLikesStore, proxyUpstream } from "@/lib/server-store";

export async function PUT(
  request: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const body = (await request.json().catch(() => ({}))) as { liked?: boolean };
  const liked = Boolean(body.liked);

  const upstream = await proxyUpstream(
    `/public/posts/${encodeURIComponent(slug)}/engagement/like`,
    {
      method: "PUT",
      body: JSON.stringify({ liked }),
    }
  );
  if (upstream && upstream.ok) {
    return NextResponse.json(await upstream.json());
  }

  const current = getInitialLikes(slug);
  const nextLikes = Math.max(0, current + (liked ? 1 : -1));
  postLikesStore.set(slug, nextLikes);

  return NextResponse.json({
    success: true,
    data: {
      likes: nextLikes,
      liked,
    },
  });
}
