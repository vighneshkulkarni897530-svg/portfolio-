import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { BlogPostSchema } from "@/schemas";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function PUT(req: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params;
    const body = await req.json();
    const result = BlogPostSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { error: "Validation failed", details: result.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const { published, ...data } = result.data;

    const existing = await prisma.blogPost.findUnique({ where: { id } });

    const updated = await prisma.blogPost.update({
      where: { id },
      data: {
        ...data,
        published,
        publishedAt: published && !existing?.publishedAt ? new Date() : existing?.publishedAt,
      },
    });

    return NextResponse.json({ success: true, post: updated });
  } catch (error) {
    console.error("Blog post update error:", error);
    return NextResponse.json(
      { error: "Failed to update blog post", details: (error as Error).message },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params;
    await prisma.blogPost.delete({
      where: { id },
    });

    return NextResponse.json({ success: true, message: "Blog post deleted successfully" });
  } catch (error) {
    console.error("Blog post delete error:", error);
    return NextResponse.json(
      { error: "Failed to delete blog post", details: (error as Error).message },
      { status: 500 }
    );
  }
}
