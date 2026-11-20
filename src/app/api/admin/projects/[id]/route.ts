import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { ProjectSchema } from "@/schemas";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(req: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params;
    const project = await prisma.project.findUnique({
      where: { id },
      include: { images: true },
    });

    if (!project) {
      return NextResponse.json({ error: "Project not found" }, { status: 404 });
    }

    return NextResponse.json(project);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch project", details: (error as Error).message },
      { status: 500 }
    );
  }
}

export async function PUT(req: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params;
    const body = await req.json();
    const result = ProjectSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { error: "Validation failed", details: result.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const { images, ...projectData } = result.data;

    // Update project attributes
    const updated = await prisma.project.update({
      where: { id },
      data: {
        ...projectData,
      },
      include: { images: true },
    });

    // If new images provided, update them
    if (images && Array.isArray(images)) {
      await prisma.projectImage.deleteMany({ where: { projectId: id } });
      await prisma.projectImage.createMany({
        data: images.map((img, idx) => ({
          projectId: id,
          url: img.url,
          caption: img.caption || null,
          isThumbnail: img.isThumbnail ?? idx === 0,
          order: img.order ?? idx,
        })),
      });
    }

    const finalProject = await prisma.project.findUnique({
      where: { id },
      include: { images: true },
    });

    return NextResponse.json({ success: true, project: finalProject });
  } catch (error) {
    console.error("Project update error:", error);
    return NextResponse.json(
      { error: "Failed to update project", details: (error as Error).message },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params;
    await prisma.project.delete({
      where: { id },
    });

    return NextResponse.json({ success: true, message: "Project deleted successfully" });
  } catch (error) {
    console.error("Project delete error:", error);
    return NextResponse.json(
      { error: "Failed to delete project", details: (error as Error).message },
      { status: 500 }
    );
  }
}
