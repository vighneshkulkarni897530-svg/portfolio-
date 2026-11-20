import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { EducationSchema } from "@/schemas";
import { getEducation } from "@/services/portfolioService";

export async function GET() {
  const education = await getEducation();
  return NextResponse.json(education);
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const result = EducationSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { error: "Validation failed", details: result.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const education = await prisma.education.create({
      data: result.data,
    });

    return NextResponse.json({ success: true, education }, { status: 201 });
  } catch (error) {
    console.error("Education creation error:", error);
    return NextResponse.json(
      { error: "Failed to create education entry", details: (error as Error).message },
      { status: 500 }
    );
  }
}
