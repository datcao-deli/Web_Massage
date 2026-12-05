import { NextRequest, NextResponse } from "next/server";
import { PUBLIC_CONFIG_RAW } from "@/data/site-config";
import { proxyUpstream } from "@/lib/server-store";

export async function GET(request: NextRequest) {
  const upstream = await proxyUpstream(
    `/public/config${request.nextUrl.search}`
  );
  if (upstream && upstream.ok) {
    const body = await upstream.json();
    return NextResponse.json(body);
  }

  return NextResponse.json({
    success: true,
    data: PUBLIC_CONFIG_RAW,
  });
}
