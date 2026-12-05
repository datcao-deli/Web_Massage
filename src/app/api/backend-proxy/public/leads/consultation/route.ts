import { NextRequest, NextResponse } from "next/server";
import { isValidName, isValidPhone } from "@/lib/format";
import {
  consultationLeads,
  generateCode,
  proxyUpstream,
} from "@/lib/server-store";
import type { ConsultationPayload } from "@/types/spa";

export async function POST(request: NextRequest) {
  const rawBody = await request.text();
  let payload: Partial<ConsultationPayload>;
  try {
    payload = JSON.parse(rawBody) as Partial<ConsultationPayload>;
  } catch {
    return NextResponse.json(
      { success: false, error: "Invalid JSON payload" },
      { status: 400 }
    );
  }

  if (!payload.fullName || !isValidName(payload.fullName)) {
    return NextResponse.json(
      { success: false, error: "Please enter a valid name." },
      { status: 400 }
    );
  }

  if (!payload.phone || !isValidPhone(payload.phone)) {
    return NextResponse.json(
      { success: false, error: "Please enter a valid phone number." },
      { status: 400 }
    );
  }

  const upstream = await proxyUpstream("/public/leads/consultation", {
    method: "POST",
    body: rawBody,
  });
  if (upstream && upstream.ok) {
    return NextResponse.json(await upstream.json());
  }

  const lead = {
    leadId: generateCode("LEAD"),
    receivedAt: new Date().toISOString(),
    payload,
  };
  consultationLeads.push(lead);

  return NextResponse.json(
    {
      success: true,
      data: {
        leadId: lead.leadId,
      },
    },
    { status: 201 }
  );
}
