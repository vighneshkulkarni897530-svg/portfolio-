import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { BlogPostSchema } from "@/schemas";
import { getBlogPosts } from "@/services/portfolioService";

export async function GET() {
  const posts = await getBlogPosts(false);
  return NextResponse.json(posts);
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const result = BlogPostSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { error: "Validation failed", details: result.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const { published, ...data } = result.data;

    const post = await prisma.blogPost.create({
      data: {
        ...data,
        published,
        publishedAt: published ? new Date() : null,
      },
    });

    return NextResponse.json({ success: true, post }, { status: 201 });
  } catch (error) {
    console.error("Blog post creation error:", error);
    return NextResponse.json(
      { error: "Failed to create blog post", details: (error as Error).message },
      { status: 500 }
    );
  }
}
