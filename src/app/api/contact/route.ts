import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { ContactMessageSchema } from "@/schemas";

// In-memory rate limiting map for basic spam mitigation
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
    const { honeypot, ...contactData } = body;

    // Honeypot spam detection: bot filled the hidden honeypot field
    if (honeypot) {
      return NextResponse.json({ success: true, message: "Message dispatched successfully." });
    }

    // Zod validation
    const result = ContactMessageSchema.safeParse(contactData);
    if (!result.success) {
      return NextResponse.json(
        { error: "Validation error", details: result.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const { name, email, subject, message } = result.data;

    // 1. Persist to PostgreSQL if available
    try {
      await prisma.contactMessage.create({
        data: {
          name,
          email,
          subject: subject || "Portfolio Contact Inquiry",
          message,
          ipAddress: ip,
        },
      });
    } catch (dbError) {
      console.warn("Could not save contact message to database, fallback logging:", (dbError as Error).message);
    }

    // 2. Server-side log
    console.log(`[Contact Submission] From: ${name} <${email}> | Subject: ${subject}`);

    return NextResponse.json({
      success: true,
      message: "Thank you for reaching out! Your message has been received, and Vighnesh will respond promptly.",
    });
  } catch (error) {
    console.error("Contact API error:", error);
    return NextResponse.json(
      { error: "Internal server error processing message. Please reach out directly via email." },
      { status: 500 }
    );
  }
}
