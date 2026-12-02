import { NextResponse } from "next/server";
import { getMailerLiteGroupId, syncMailerLiteSubscriber } from "@/lib/mailerlite";
import { getOptionalEnv, getRequiredEnv } from "@/lib/server-env";
import { createSupabaseServerClient } from "@/lib/supabase-server";
import { apiErrorResponse } from "@/lib/api-errors";

type FeedbackPayload = {
  email?: string;
  fitness_goal?: string;
  biggest_challenge?: string;
  most_interesting_feature?: string;
  would_pay?: string;
  utm_source?: string | null;
  utm_medium?: string | null;
  utm_campaign?: string | null;
};

export async function POST(request: Request) {
  try {
    const payload = (await request.json()) as FeedbackPayload;
    if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
      return NextResponse.json({ error: "Invalid feedback payload." }, { status: 400 });
    }
    const email = normalizeEmail(payload.email);

    if (!email) {
      return NextResponse.json({ error: "A valid email address is required." }, { status: 400 });
    }

    const supabase = createSupabaseServerClient();
    getRequiredEnv("MAILERLITE_API_KEY");
    const table = getOptionalEnv("SUPABASE_FEEDBACK_TABLE", "beta_feedback");

    const { data: existing, error: existingError } = await supabase
      .from(table)
      .select("id")
      .eq("email", email)
      .maybeSingle<{ id: number }>();

    if (existingError) {
      throw existingError;
    }

    if (existing) {
      await syncMailerLiteSubscriber({
        email,
        groupId: getMailerLiteGroupId("MAILERLITE_FEEDBACK_GROUP_ID"),
      });
      return NextResponse.json({
        ok: true,
        alreadyJoined: true,
        message: "You have already joined the beta program.",
      });
    }

    const { error } = await supabase.from(table).insert({
      email,
      fitness_goal: cleanText(payload.fitness_goal),
      biggest_challenge: cleanText(payload.biggest_challenge),
      most_interesting_feature: cleanText(payload.most_interesting_feature),
      would_pay: cleanText(payload.would_pay),
      utm_source: cleanNullableText(payload.utm_source),
      utm_medium: cleanNullableText(payload.utm_medium),
      utm_campaign: cleanNullableText(payload.utm_campaign),
    });

    if (error) {
      throw error;
    }

    await syncMailerLiteSubscriber({
      email,
      groupId: getMailerLiteGroupId("MAILERLITE_FEEDBACK_GROUP_ID"),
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

function cleanText(value: unknown) {
  return typeof value === "string" ? value.trim().slice(0, 2000) : "";
}

function cleanNullableText(value: unknown) {
  if (typeof value !== "string") {
    return null;
  }

  const normalized = value.trim().slice(0, 500);
  return normalized ? normalized : null;
}
