import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function PATCH(req: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params;
    const body = await req.json();

    const updated = await prisma.contactMessage.update({
      where: { id },
      data: {
        read: body.read !== undefined ? !!body.read : undefined,
        replied: body.replied !== undefined ? !!body.replied : undefined,
      },
    });

    return NextResponse.json({ success: true, message: updated });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to update message status", details: (error as Error).message },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params;
    await prisma.contactMessage.delete({
      where: { id },
    });

    return NextResponse.json({ success: true, message: "Contact message deleted successfully" });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to delete contact message", details: (error as Error).message },
      { status: 500 }
    );
  }
}
