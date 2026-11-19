import { NextResponse } from "next/server";
import { prisma } from "../../../../lib/prisma";

type RouteContext = { params: Promise<{ slug: string }> };

export async function GET(_request: Request, { params }: RouteContext) {
  try {
    const { slug } = await params;
    const post = await prisma.blogPost.findFirst({
      where: { slug, isPublished: true },
    });

    if (!post) {
      return NextResponse.json(
        { success: false, message: "Blog post not found." },
        { status: 404 },
      );
    }

    return NextResponse.json({ success: true, data: post });
  } catch (error) {
    console.error("PUBLIC BLOG POST ERROR:", error);
    return NextResponse.json(
      { success: false, message: "Failed to load blog post." },
      { status: 500 },
    );
  }
}