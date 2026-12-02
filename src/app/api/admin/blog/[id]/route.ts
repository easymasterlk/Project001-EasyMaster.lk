import { NextRequest, NextResponse } from "next/server";
import { prisma } from "../../../../../lib/prisma";
import { requireAdmin } from "../../../../../lib/require-admin";

type RouteContext = { params: Promise<{ id: string }> };

export async function PUT(request: NextRequest, { params }: RouteContext) {
  if (!(await requireAdmin())) {
    return NextResponse.json({ success: false, message: "Unauthorized." }, { status: 401 });
  }

  try {
    const { id } = await params;
    const body = await request.json();
    const existing = await prisma.blogPost.findUnique({ where: { id } });

    if (!existing) {
      return NextResponse.json({ success: false, message: "Blog post not found." }, { status: 404 });
    }

    const isPublished = body.isPublished === true;
    const title = String(body.title ?? existing.title).trim();
    const slug = String(body.slug ?? existing.slug)
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");

    const post = await prisma.blogPost.update({
      where: { id },
      data: {
        title,
        slug,
        excerpt: String(body.excerpt ?? existing.excerpt).trim(),
        content: String(body.content ?? existing.content).trim(),
        category: String(body.category ?? existing.category).trim() || existing.category,
        tags: Array.isArray(body.tags)
          ? body.tags.map((tag: unknown) => String(tag).trim().toLowerCase()).filter(Boolean)
          : existing.tags,
        authorName: String(body.authorName ?? existing.authorName).trim() || existing.authorName,
        coverImageUrl: String(body.coverImageUrl ?? "").trim() || null,
        coverImagePublicId: String(body.coverImagePublicId ?? "").trim() || null,
        readTimeMinutes: Math.max(1, Number(body.readTimeMinutes) || existing.readTimeMinutes),
        sortOrder: Number(body.sortOrder) || 0,
        isPublished,
        publishedAt: isPublished ? existing.publishedAt ?? new Date() : null,
      },
    });

    return NextResponse.json({ success: true, data: post });
  } catch (error) {
    console.error("UPDATE BLOG POST ERROR:", error);
    return NextResponse.json({ success: false, message: "Could not update blog post." }, { status: 500 });
  }
}

export async function DELETE(_request: NextRequest, { params }: RouteContext) {
  if (!(await requireAdmin())) {
    return NextResponse.json({ success: false, message: "Unauthorized." }, { status: 401 });
  }

  try {
    const { id } = await params;
    await prisma.blogPost.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("DELETE BLOG POST ERROR:", error);
    return NextResponse.json({ success: false, message: "Could not delete blog post." }, { status: 500 });
  }
}