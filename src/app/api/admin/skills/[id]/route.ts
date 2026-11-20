import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { SkillSchema } from "@/schemas";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function PUT(req: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params;
    const body = await req.json();
    const result = SkillSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { error: "Validation failed", details: result.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const updated = await prisma.skill.update({
      where: { id },
      data: result.data,
    });

    return NextResponse.json({ success: true, skill: updated });
  } catch (error) {
    console.error("Skill update error:", error);
    return NextResponse.json(
      { error: "Failed to update skill", details: (error as Error).message },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params;
    await prisma.skill.delete({
      where: { id },
    });

    return NextResponse.json({ success: true, message: "Skill deleted successfully" });
  } catch (error) {
    console.error("Skill delete error:", error);
    return NextResponse.json(
      { error: "Failed to delete skill", details: (error as Error).message },
      { status: 500 }
    );
  }
}
