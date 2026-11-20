import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { AchievementSchema } from "@/schemas";
import { getAchievements } from "@/services/portfolioService";

export async function GET() {
  const achievements = await getAchievements();
  return NextResponse.json(achievements);
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const result = AchievementSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { error: "Validation failed", details: result.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const achievement = await prisma.achievement.create({
      data: result.data,
    });

    return NextResponse.json({ success: true, achievement }, { status: 201 });
  } catch (error) {
    console.error("Achievement creation error:", error);
    return NextResponse.json(
      { error: "Failed to create achievement", details: (error as Error).message },
      { status: 500 }
    );
  }
}
