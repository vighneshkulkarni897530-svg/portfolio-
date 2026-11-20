import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { SiteSettingsSchema } from "@/schemas";
import { getSiteSettings } from "@/services/portfolioService";

export async function GET() {
  const settings = await getSiteSettings();
  return NextResponse.json(settings);
}

export async function PUT(req: NextRequest) {
  try {
    const body = await req.json();
    const result = SiteSettingsSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { error: "Validation failed", details: result.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const existing = await prisma.siteSettings.findFirst();

    let updated;
    if (existing) {
      updated = await prisma.siteSettings.update({
        where: { id: existing.id },
        data: result.data,
      });
    } else {
      updated = await prisma.siteSettings.create({
        data: result.data,
      });
    }

    return NextResponse.json({ success: true, settings: updated });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to update settings", details: (error as Error).message },
      { status: 500 }
    );
  }
}
