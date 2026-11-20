import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { AchievementSchema } from "@/schemas";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function PUT(req: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params;
    const body = await req.json();
    const result = AchievementSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { error: "Validation failed", details: result.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const updated = await prisma.achievement.update({
      where: { id },
      data: result.data,
    });

    return NextResponse.json({ success: true, achievement: updated });
  } catch (error) {
    console.error("Achievement update error:", error);
    return NextResponse.json(
      { error: "Failed to update achievement", details: (error as Error).message },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params;
    await prisma.achievement.delete({
      where: { id },
    });

    return NextResponse.json({ success: true, message: "Achievement deleted successfully" });
  } catch (error) {
    console.error("Achievement delete error:", error);
    return NextResponse.json(
      { error: "Failed to delete achievement", details: (error as Error).message },
      { status: 500 }
    );
  }
}
