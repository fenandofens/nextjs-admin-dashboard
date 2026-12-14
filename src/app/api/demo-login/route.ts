import { NextResponse } from "next/server";

interface DemoLoginRequest {
  email: string;
  password: string;
}

function isDemoLoginRequest(value: unknown): value is DemoLoginRequest {
  return (
    typeof value === "object" &&
    value !== null &&
    "email" in value &&
    typeof value.email === "string" &&
    "password" in value &&
    typeof value.password === "string"
  );
}

export async function POST(request: Request) {
  if (process.env.NODE_ENV !== "development") {
    return NextResponse.json({ error: "Not found." }, { status: 404 });
  }

  const demoEmail = process.env.FYNE_DEMO_EMAIL;
  const demoPassword = process.env.FYNE_DEMO_PASSWORD;
  if (!demoEmail || !demoPassword) {
    return NextResponse.json(
      { error: "Local demo credentials are not configured in .env.development.local." },
      { status: 503 },
    );
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Send valid JSON credentials." }, { status: 400 });
  }

  if (!isDemoLoginRequest(payload)) {
    return NextResponse.json({ error: "Email and password are required." }, { status: 400 });
  }

  const emailMatches = payload.email.trim().toLocaleLowerCase() === demoEmail.trim().toLocaleLowerCase();
  if (!emailMatches || payload.password !== demoPassword) {
    return NextResponse.json({ error: "The demo email or password is incorrect." }, { status: 401 });
  }

  return NextResponse.json({ ok: true });
}
