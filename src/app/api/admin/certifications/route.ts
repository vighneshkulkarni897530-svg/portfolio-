import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { CertificationSchema } from "@/schemas";
import { getCertifications } from "@/services/portfolioService";

export async function GET() {
  const certs = await getCertifications();
  return NextResponse.json(certs);
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const result = CertificationSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { error: "Validation failed", details: result.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const cert = await prisma.certification.create({
      data: result.data,
    });

    return NextResponse.json({ success: true, certification: cert }, { status: 201 });
  } catch (error) {
    console.error("Certification creation error:", error);
    return NextResponse.json(
      { error: "Failed to create certification", details: (error as Error).message },
      { status: 500 }
    );
  }
}
