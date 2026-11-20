import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { ProjectSchema } from "@/schemas";
import { getProjects } from "@/services/portfolioService";

export async function GET() {
  const projects = await getProjects();
  return NextResponse.json(projects);
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const result = ProjectSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { error: "Validation failed", details: result.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const { images, ...projectData } = result.data;

    const project = await prisma.project.create({
      data: {
        ...projectData,
        images: images && images.length > 0 ? {
          create: images.map((img, idx) => ({
            url: img.url,
            caption: img.caption || null,
            isThumbnail: img.isThumbnail ?? idx === 0,
            order: img.order ?? idx,
          })),
        } : undefined,
      },
      include: { images: true },
    });

    return NextResponse.json({ success: true, project }, { status: 201 });
  } catch (error) {
    console.error("Project creation error:", error);
    return NextResponse.json(
      { error: "Failed to create project", details: (error as Error).message },
      { status: 500 }
    );
  }
}
