import { NextResponse } from "next/server";
import { EnquiryPayload } from "@/types";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<EnquiryPayload>;

    if (!body.name || body.name.trim().length < 2) {
      return NextResponse.json(
        { success: false, message: "Please provide your full name." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!body.email || !emailRegex.test(body.email)) {
      return NextResponse.json(
        { success: false, message: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    if (!body.phone || body.phone.trim().length < 6) {
      return NextResponse.json(
        { success: false, message: "Please provide a valid phone number." },
        { status: 400 }
      );
    }

    if (!body.message || body.message.trim().length < 8) {
      return NextResponse.json(
        {
          success: false,
          message: "Please include a brief message about your enquiry.",
        },
        { status: 400 }
      );
    }

    const referenceId = `BSM-${Date.now().toString(36).toUpperCase()}`;

    return NextResponse.json({
      success: true,
      referenceId,
      message:
        "Thank you. Your trade enquiry has been recorded and our concierge team will respond within 24 business hours.",
    });
  } catch {
    return NextResponse.json(
      { success: false, message: "Invalid request payload." },
      { status: 400 }
    );
  }
}
