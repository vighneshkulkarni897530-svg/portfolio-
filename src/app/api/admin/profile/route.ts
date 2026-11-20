import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { ProfileSchema } from "@/schemas";
import { getProfile } from "@/services/portfolioService";

export async function GET() {
  const profile = await getProfile();
  return NextResponse.json(profile);
}

export async function PUT(req: NextRequest) {
  try {
    const body = await req.json();
    const result = ProfileSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { error: "Validation failed", details: result.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const data = result.data;
    const existing = await prisma.profile.findFirst();

    let updated;
    if (existing) {
      updated = await prisma.profile.update({
        where: { id: existing.id },
        data,
      });
    } else {
      updated = await prisma.profile.create({
        data,
      });
    }

    return NextResponse.json({ success: true, profile: updated });
  } catch (error) {
    console.error("Profile update error:", error);
    return NextResponse.json(
      { error: "Failed to update profile", details: (error as Error).message },
      { status: 500 }
    );
  }
}
