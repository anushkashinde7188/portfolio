import { NextResponse } from "next/server";

interface ContactPayload {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
  botField?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(request: Request) {
  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  if (body.botField && body.botField.trim().length > 0) {
    return NextResponse.json(
      { ok: false, error: "Unable to process submission." },
      { status: 400 }
    );
  }

  const name = body.name?.trim() ?? "";
  const email = body.email?.trim() ?? "";
  const subject = body.subject?.trim() ?? "";
  const message = body.message?.trim() ?? "";

  if (name.length < 2 || name.length > 100) {
    return NextResponse.json(
      { ok: false, error: "Please enter your name (2–100 characters)." },
      { status: 400 }
    );
  }

  if (!EMAIL_PATTERN.test(email) || email.length > 254) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  if (subject.length < 2 || subject.length > 160) {
    return NextResponse.json(
      { ok: false, error: "Please enter a subject (2–160 characters)." },
      { status: 400 }
    );
  }

  if (message.length < 10 || message.length > 4000) {
    return NextResponse.json(
      { ok: false, error: "Please enter a message of at least 10 characters." },
      { status: 400 }
    );
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL;
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>";

  const netlifyFormsAvailable = Boolean(
    process.env.NETLIFY === "true" || process.env.NETLIFY_IMAGES_CDN_DOMAIN
  );

  // Never fake successful message submission when email integration is not configured
  if (!resendApiKey || !toEmail) {
    if (!netlifyFormsAvailable) {
      console.warn(
        "[contact-api] RESEND_API_KEY or CONTACT_TO_EMAIL is not configured."
      );
    }
    return NextResponse.json(
      {
        ok: false,
        configured: false,
        netlifyFormsAvailable,
        error:
          "Direct form delivery is currently unavailable. Please send your message directly using the email button below.",
      },
      { status: 503 }
    );
  }

  try {
    const resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: `[Portfolio] ${subject}`,
        text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      }),
    });

    if (!resendResponse.ok) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Unable to deliver your message right now. Please try emailing directly.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      configured: true,
      message: "Thank you — your message was delivered successfully.",
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Unable to reach the email service right now. Please try emailing directly.",
      },
      { status: 502 }
    );
  }
}
