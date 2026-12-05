import { NextRequest, NextResponse } from "next/server";
import { getServiceMenuByLang } from "@/data/services";
import { resolveLang } from "@/lib/i18n";
import { proxyUpstream } from "@/lib/server-store";

export async function GET(request: NextRequest) {
  const upstream = await proxyUpstream(
    `/public/pages/services/menu${request.nextUrl.search}`
  );
  if (upstream && upstream.ok) {
    return NextResponse.json(await upstream.json());
  }

  const lang = resolveLang(request.nextUrl.searchParams.get("lang"));
  return NextResponse.json({
    success: true,
    data: getServiceMenuByLang(lang),
  });
}
