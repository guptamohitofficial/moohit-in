import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

interface ContactPayload {
  name?: string;
  company?: string;
  email?: string;
  model?: string;
  timeline?: string;
  scope?: string;
}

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

    const host = process.env.SMTP_HOST || "smtp.gmail.com";
    const port = Number(process.env.SMTP_PORT || 587);
    const secure = process.env.SMTP_SECURE === "true";
    const user = process.env.SMTP_USER;
    const pass = process.env.SMTP_PASS;
    const from = process.env.SMTP_FROM || user;
    const to = process.env.CONTACT_TO_EMAIL || "moohitgupta1@gmail.com";

    if (!user || !pass) {
      return NextResponse.json(
        { error: "SMTP credentials are not configured on the server." },
        { status: 500 }
      );
    }

    const transporter = nodemailer.createTransport({
      host,
      port,
      secure,
      auth: { user, pass },
    });

    const subject = `[moohit.in] ${model}: ${company || name}`;
    const text = [
      "Executive Consultation Brief",
      "----------------------------------------",
      `From: ${name}${company ? ` (${company})` : ""}`,
      `Email: ${email}`,
      `Engagement Model: ${model}`,
      `Target Timeline: ${timeline}`,
      "",
      "Objective & Scope:",
      scope,
    ].join("\n");

    await transporter.sendMail({
      from,
      to,
      replyTo: email,
      subject,
      text,
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Contact API error:", err);
    return NextResponse.json(
      { error: "Failed to send inquiry. Please email moohitgupta1@gmail.com directly." },
      { status: 500 }
    );
  }
}
