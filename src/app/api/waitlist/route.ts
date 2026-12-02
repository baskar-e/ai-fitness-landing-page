import { NextResponse } from "next/server";
import { getMailerLiteGroupId, syncMailerLiteSubscriber } from "@/lib/mailerlite";
import { getOptionalEnv, getRequiredEnv } from "@/lib/server-env";
import { createSupabaseServerClient } from "@/lib/supabase-server";
import { apiErrorResponse } from "@/lib/api-errors";

type WaitlistPayload = {
  email?: string;
  source?: string;
  utm_source?: string | null;
  utm_medium?: string | null;
  utm_campaign?: string | null;
};

export async function POST(request: Request) {
  try {
    const payload = (await request.json()) as WaitlistPayload;
    if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
      return NextResponse.json({ error: "Invalid signup payload." }, { status: 400 });
    }
    const email = normalizeEmail(payload.email);

    if (!email) {
      return NextResponse.json({ error: "A valid email address is required." }, { status: 400 });
    }

    const supabase = createSupabaseServerClient();
    getRequiredEnv("MAILERLITE_API_KEY");
    const table = getOptionalEnv("SUPABASE_WAITLIST_TABLE", "waitlist_signups");
    const source = cleanNullableText(payload.source) || "waitlist";

    const { data: existing, error: existingError } = await supabase
      .from(table)
      .select("id")
      .eq("email", email)
      .maybeSingle<{ id: number }>();

    if (existingError) {
      throw existingError;
    }

    if (existing) {
      // The previous request may have saved the row before MailerLite failed.
      await syncMailerLiteSubscriber({
        email,
        groupId: getMailerLiteGroupId("MAILERLITE_WAITLIST_GROUP_ID"),
        fields: { waitlist_position: existing.id },
      });
      return NextResponse.json({
        ok: true,
        alreadyJoined: true,
        message: "You have already joined the waitlist.",
      });
    }

    const { data, error } = await supabase
      .from(table)
      .insert({
        email,
        source,
        utm_source: cleanNullableText(payload.utm_source),
        utm_medium: cleanNullableText(payload.utm_medium),
        utm_campaign: cleanNullableText(payload.utm_campaign),
      })
      .select("id")
      .single<{ id: number }>();

    if (error) {
      throw error;
    }

    await syncMailerLiteSubscriber({
      email,
      groupId: getMailerLiteGroupId("MAILERLITE_WAITLIST_GROUP_ID"),
      fields: {
        waitlist_position: data.id,
      },
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    return apiErrorResponse(error);
  }
}

function normalizeEmail(email: unknown) {
  if (typeof email !== "string") {
    return "";
  }

  const normalized = email.trim().toLowerCase();
  return normalized.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalized) ? normalized : "";
}

function cleanNullableText(value: unknown) {
  if (typeof value !== "string") {
    return null;
  }

  const normalized = value.trim().slice(0, 500);
  return normalized ? normalized : null;
}
