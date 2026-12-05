import { NextRequest, NextResponse } from "next/server";
import { isValidName, isValidPhone } from "@/lib/format";
import {
  bookingsByKey,
  bookingsList,
  generateCode,
  proxyUpstream,
} from "@/lib/server-store";
import type { BookingPayload } from "@/types/spa";

export async function POST(request: NextRequest) {
  const idempotencyKey = request.headers.get("Idempotency-Key")?.trim() || "";
  const rawBody = await request.text();

  let payload: Partial<BookingPayload>;
  try {
    payload = JSON.parse(rawBody) as Partial<BookingPayload>;
  } catch {
    return NextResponse.json(
      { success: false, error: "Invalid JSON payload" },
      { status: 400 }
    );
  }

  if (!payload.fullName || !isValidName(payload.fullName)) {
    return NextResponse.json(
      { success: false, error: "Please enter a valid full name." },
      { status: 400 }
    );
  }

  if (!payload.phone || !isValidPhone(payload.phone)) {
    return NextResponse.json(
      { success: false, error: "Please enter a valid phone number." },
      { status: 400 }
    );
  }

  if (!payload.scheduledAt) {
    return NextResponse.json(
      { success: false, error: "Please choose an appointment date and time." },
      { status: 400 }
    );
  }

  if (!Array.isArray(payload.items) || payload.items.length === 0) {
    return NextResponse.json(
      { success: false, error: "Please select at least one treatment." },
      { status: 400 }
    );
  }

  const upstream = await proxyUpstream("/public/bookings", {
    method: "POST",
    body: rawBody,
    headers: idempotencyKey ? { "Idempotency-Key": idempotencyKey } : undefined,
  });
  if (upstream && upstream.ok) {
    return NextResponse.json(await upstream.json());
  }

  if (idempotencyKey && bookingsByKey.has(idempotencyKey)) {
    const existing = bookingsByKey.get(idempotencyKey)!;
    return NextResponse.json({
      success: true,
      data: {
        bookingCode: existing.bookingCode,
        receivedAt: existing.receivedAt,
      },
    });
  }

  const record = {
    bookingCode: generateCode("DANAMA"),
    receivedAt: new Date().toISOString(),
    payload,
  };

  if (idempotencyKey) {
    bookingsByKey.set(idempotencyKey, record);
  }
  bookingsList.push(record);

  return NextResponse.json(
    {
      success: true,
      data: {
        bookingCode: record.bookingCode,
        receivedAt: record.receivedAt,
      },
    },
    { status: 201 }
  );
}
