import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { ResumeSchema } from "@/schemas";
import { getActiveResume } from "@/services/portfolioService";

export async function GET() {
  try {
    const resumes = await prisma.resume.findMany({
      orderBy: { uploadedAt: "desc" },
    });
    return NextResponse.json(resumes);
  } catch {
    const active = await getActiveResume();
    return NextResponse.json([active]);
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const result = ResumeSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { error: "Validation failed", details: result.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const { active, ...data } = result.data;

    // If marked active, deactivate all others
    if (active) {
      await prisma.resume.updateMany({
        data: { active: false },
      });
    }

    const resume = await prisma.resume.create({
      data: {
        ...data,
        active: active ?? true,
      },
    });

    return NextResponse.json({ success: true, resume }, { status: 201 });
  } catch (error) {
    console.error("Resume creation error:", error);
    return NextResponse.json(
      { error: "Failed to save resume", details: (error as Error).message },
      { status: 500 }
    );
  }
}

export async function PUT(req: NextRequest) {
  try {
    const body = await req.json();
    const { id, active } = body;

    if (!id) {
      return NextResponse.json({ error: "Resume ID is required" }, { status: 400 });
    }

    if (active) {
      await prisma.resume.updateMany({
        data: { active: false },
      });
    }

    const updated = await prisma.resume.update({
      where: { id },
      data: { active: !!active },
    });

    return NextResponse.json({ success: true, resume: updated });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to update resume state", details: (error as Error).message },
      { status: 500 }
    );
  }
}
