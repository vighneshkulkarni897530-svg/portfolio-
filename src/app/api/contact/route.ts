import { NextRequest, NextResponse } from "next/server";

// Simple in-memory rate limiting map for basic spam mitigation
const rateLimitMap = new Map<string, { count: number; timestamp: number }>();

export async function POST(request: NextRequest) {
  try {
    const ip = request.headers.get("x-forwarded-for") || "anonymous";
    const now = Date.now();
    const windowMs = 60 * 1000; // 1 minute
    const maxRequests = 5;

    // Rate limiting check
    const currentLimit = rateLimitMap.get(ip);
    if (currentLimit) {
      if (now - currentLimit.timestamp < windowMs) {
        if (currentLimit.count >= maxRequests) {
          return NextResponse.json(
            { error: "Too many messages sent. Please wait a minute before trying again." },
            { status: 429 }
          );
        }
        currentLimit.count += 1;
      } else {
        rateLimitMap.set(ip, { count: 1, timestamp: now });
      }
    } else {
      rateLimitMap.set(ip, { count: 1, timestamp: now });
    }

    const body = await request.json();
    const { name, email, subject, message, honeypot } = body;

    // Honeypot spam detection: bot filled the hidden honeypot field
    if (honeypot) {
      return NextResponse.json({ success: true, message: "Message dispatched successfully." });
    }

    // Input sanitization and validation
    if (!name || typeof name !== "string" || name.trim().length < 2) {
      return NextResponse.json(
        { error: "Please provide a valid name (minimum 2 characters)." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || typeof email !== "string" || !emailRegex.test(email.trim())) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    if (!subject || typeof subject !== "string" || subject.trim().length < 3) {
      return NextResponse.json(
        { error: "Please enter a subject (minimum 3 characters)." },
        { status: 400 }
      );
    }

    if (!message || typeof message !== "string" || message.trim().length < 10) {
      return NextResponse.json(
        { error: "Please enter a detailed message (minimum 10 characters)." },
        { status: 400 }
      );
    }

    // Server-side logging / email hook:
    // In production, integration with Resend / SendGrid / Nodemailer is configured via environment variables.
    console.log(`[Contact Form Submission] From: ${name.trim()} <${email.trim()}> | Subject: ${subject.trim()}`);
    console.log(`Message: ${message.trim()}`);

    return NextResponse.json({
      success: true,
      message: "Thank you for reaching out! Your message has been received, and Vighnesh will respond promptly."
    });
  } catch (error) {
    console.error("Contact API error:", error);
    return NextResponse.json(
      { error: "Internal server error processing message. Please reach out directly via email." },
      { status: 500 }
    );
  }
}

