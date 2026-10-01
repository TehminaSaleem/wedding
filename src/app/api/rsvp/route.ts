import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { couple } from "@/lib/config";

export const runtime = "nodejs";

type RsvpPayload = {
  name?: string;
  email?: string;
  attending?: "yes" | "no";
  guests?: string | number;
  note?: string;
  company?: string;
};

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

export async function POST(request: Request) {
  let body: RsvpPayload;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const { name, email, attending, guests, note, company } = body;

  if (company) {
    return NextResponse.json({ ok: true });
  }

  if (!name || !email || (attending !== "yes" && attending !== "no")) {
    return NextResponse.json(
      { error: "Please fill in your name, email, and whether you can make it." },
      { status: 400 }
    );
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    return NextResponse.json({ error: "That email address doesn't look right." }, { status: 400 });
  }

  const { GMAIL_ADDRESS, GMAIL_APP_PASSWORD } = process.env;

  if (!GMAIL_ADDRESS || !GMAIL_APP_PASSWORD) {
    console.error(
      "RSVP email is not configured — GMAIL_ADDRESS and GMAIL_APP_PASSWORD are required."
    );
    return NextResponse.json(
      { error: "RSVPs can't be sent right now — please try again later." },
      { status: 500 }
    );
  }

  if (!emailPattern.test(GMAIL_ADDRESS)) {
    console.error("RSVP email is not configured — GMAIL_ADDRESS is not a valid email address.");
    return NextResponse.json(
      { error: "RSVP email settings are invalid — please check the Gmail address in .env.local." },
      { status: 500 }
    );
  }

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: { user: GMAIL_ADDRESS, pass: GMAIL_APP_PASSWORD },
  });

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeNote = note ? escapeHtml(note) : "";
  const guestCount = guests ? Number(guests) || 1 : 1;
  const attendingLine = attending === "yes" ? "Joyfully accepts" : "Regretfully declines";

  try {
    await transporter.sendMail({
      from: GMAIL_ADDRESS,
      to: GMAIL_ADDRESS,
      replyTo: email,
      subject: `RSVP from ${name} — ${attending === "yes" ? "Attending" : "Not attending"}`,
      text: [
        `New RSVP for ${couple.fullNames}`,
        "",
        `Name: ${name}`,
        `Email: ${email}`,
        `Response: ${attendingLine}`,
        `Guests: ${guestCount}`,
        note ? `Note: ${note}` : null,
      ]
        .filter(Boolean)
        .join("\n"),
      html: `
        <div style="font-family: Georgia, serif; color: #2b2e26;">
          <h2 style="margin-bottom: 4px;">New RSVP</h2>
          <p style="color:#6f6c5c; margin-top:0;">${couple.fullNames}</p>
          <table cellpadding="6" style="border-collapse: collapse;">
            <tr><td><strong>Name</strong></td><td>${safeName}</td></tr>
            <tr><td><strong>Email</strong></td><td>${safeEmail}</td></tr>
            <tr><td><strong>Response</strong></td><td>${attendingLine}</td></tr>
            <tr><td><strong>Guests</strong></td><td>${guestCount}</td></tr>
            ${safeNote ? `<tr><td><strong>Note</strong></td><td>${safeNote}</td></tr>` : ""}
          </table>
        </div>
      `,
    });
  } catch (err) {
    console.error("Failed to send RSVP email:", err);
    return NextResponse.json(
      { error: "We couldn't send your RSVP just now — please try again." },
      { status: 502 }
    );
  }

  return NextResponse.json({ ok: true });
}
