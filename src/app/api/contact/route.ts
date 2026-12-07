import { NextResponse } from "next/server";

interface ContactPayload {
  name?: string;
  company?: string;
  email?: string;
  model?: string;
  timeline?: string;
  scope?: string;
}

const RELAY_URL =
  process.env.FORM_RELAY_URL || "https://form-submissions.moohit.in/api/submit";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;
    const name = body.name?.trim() || "";
    const company = body.company?.trim() || "";
    const email = body.email?.trim() || "";
    const model = body.model?.trim() || "Advisory Inquiry";
    const timeline = body.timeline?.trim() || "Not specified";
    const scope = body.scope?.trim() || "";

    if (!name || !email || !scope) {
      return NextResponse.json(
        { error: "Please provide your name, work email, and project scope." },
        { status: 400 }
      );
    }

    const istDate = new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Kolkata",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(new Date());

    const token = Buffer.from(`mohit@worksnet.in${istDate}`, "utf8").toString(
      "base64"
    );

    const relayRes = await fetch(RELAY_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-auth-token": token,
      },
      body: JSON.stringify({
        website: "moohit.in",
        form: "consultation-brief",
        values: {
          name,
          company,
          email,
          engagementModel: model,
          timeline,
          scope,
        },
      }),
    });

    if (!relayRes.ok) {
      const errBody = await relayRes.text();
      console.error("Form relay error:", relayRes.status, errBody);
      return NextResponse.json(
        { error: "Failed to submit inquiry. Please email moohitgupta1@gmail.com directly." },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Contact API error:", err);
    return NextResponse.json(
      { error: "Failed to send inquiry. Please email moohitgupta1@gmail.com directly." },
      { status: 500 }
    );
  }
}
