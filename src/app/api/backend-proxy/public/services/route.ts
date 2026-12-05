import { NextRequest, NextResponse } from "next/server";
import { getServicesByLang } from "@/data/services";
import { resolveLang } from "@/lib/i18n";
import { proxyUpstream } from "@/lib/server-store";

export async function GET(request: NextRequest) {
  const upstream = await proxyUpstream(
    `/public/services${request.nextUrl.search}`
  );
  if (upstream && upstream.ok) {
    return NextResponse.json(await upstream.json());
  }

  const lang = resolveLang(request.nextUrl.searchParams.get("lang"));
  const q = (request.nextUrl.searchParams.get("q") || "").trim().toLowerCase();

  let items = getServicesByLang(lang);
  if (q) {
    items = items.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q) ||
        s.key.toLowerCase().includes(q) ||
        s.groupKey.toLowerCase().includes(q)
    );
  }

  return NextResponse.json({
    success: true,
    data: items,
  });
}
