import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { SkillSchema } from "@/schemas";
import { getSkills } from "@/services/portfolioService";

export async function GET() {
  const skills = await getSkills();
  return NextResponse.json(skills);
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const result = SkillSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { error: "Validation failed", details: result.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const skill = await prisma.skill.create({
      data: result.data,
    });

    return NextResponse.json({ success: true, skill }, { status: 201 });
  } catch (error) {
    console.error("Skill creation error:", error);
    return NextResponse.json(
      { error: "Failed to create skill", details: (error as Error).message },
      { status: 500 }
    );
  }
}
