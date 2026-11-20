import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { CertificationSchema } from "@/schemas";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function PUT(req: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params;
    const body = await req.json();
    const result = CertificationSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { error: "Validation failed", details: result.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const updated = await prisma.certification.update({
      where: { id },
      data: result.data,
    });

    return NextResponse.json({ success: true, certification: updated });
  } catch (error) {
    console.error("Certification update error:", error);
    return NextResponse.json(
      { error: "Failed to update certification", details: (error as Error).message },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params;
    await prisma.certification.delete({
      where: { id },
    });

    return NextResponse.json({ success: true, message: "Certification deleted successfully" });
  } catch (error) {
    console.error("Certification delete error:", error);
    return NextResponse.json(
      { error: "Failed to delete certification", details: (error as Error).message },
      { status: 500 }
    );
  }
}
