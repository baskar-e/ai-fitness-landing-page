import { NextResponse } from "next/server";
import { MissingEnvironmentError } from "./server-env";

export function apiErrorResponse(error: unknown) {
  if (error instanceof SyntaxError) {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }
  // Report only the error category; provider errors can contain personal data.
  console.error("Signup service failed:", error instanceof Error ? error.name : "UnknownError");
  return NextResponse.json(
    { error: "Signups are temporarily unavailable. Please try again later." },
    { status: error instanceof MissingEnvironmentError ? 503 : 500 }
  );
}
