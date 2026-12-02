import { NextResponse } from "next/server";

interface ContactPayload {
  name?: string;
  email?: string;
  company?: string;
  services?: string[];
  budget?: string;
  message?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;

    const name = body.name?.trim() || "";
    const email = body.email?.trim() || "";
    const message = body.message?.trim() || "";

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and project details are required." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    // Optional Webhook / Formspree / Discord / Slack forwarding via Vercel Environment Variable
    const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
    if (webhookUrl) {
      await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "Renz Gorre Information Technology Services Portfolio",
          name,
          email,
          company: body.company?.trim() || "N/A",
          services: body.services || [],
          budget: body.budget || "Not specified",
          message,
          submittedAt: new Date().toISOString(),
        }),
      });
    } else {
      console.log("[RGITS Inquiry]", {
        name,
        email,
        company: body.company,
        services: body.services,
        budget: body.budget,
        message,
        submittedAt: new Date().toISOString(),
      });
    }

    return NextResponse.json(
      {
        ok: true,
        message:
          "Thank you! Your inquiry has been received by Renz Gorre Information Technology Services. We'll respond within 24 hours.",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: "Unable to process your request right now. Please try emailing us directly." },
      { status: 500 }
    );
  }
}
