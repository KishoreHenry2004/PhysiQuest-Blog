import { NextResponse } from "next/server";

const subscribers = new Set<string>();
const emailPattern = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const email = String(body.email || "").trim().toLowerCase();

    if (!emailPattern.test(email)) {
      return NextResponse.json({ message: "Please enter a valid email address." }, { status: 400 });
    }

    if (subscribers.has(email)) {
      return NextResponse.json({ message: "You are already on the PhysiQuest list." });
    }

    subscribers.add(email);

    // Hook for production newsletter dispatch: call Resend, Mailchimp, or SendGrid here
    // after storing the subscriber in Supabase or another durable database.
    return NextResponse.json({ message: "You are on the PhysiQuest reading list." });
  } catch {
    return NextResponse.json({ message: "Subscription failed. Please try again." }, { status: 500 });
  }
}
