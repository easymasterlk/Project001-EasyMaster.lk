import { NextRequest, NextResponse } from "next/server";
import { prisma } from "../../../../lib/prisma";
import { requireAdmin } from "../../../../lib/require-admin";

export const dynamic = "force-dynamic";

function makeSlug(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function getTags(value: unknown) {
  return Array.isArray(value)
    ? value.map((tag) => String(tag).trim().toLowerCase()).filter(Boolean)
    : String(value ?? "")
        .split(",")
        .map((tag) => tag.trim().toLowerCase())
        .filter(Boolean);
}

export async function GET() {
  if (!(await requireAdmin())) {
    return NextResponse.json({ success: false, message: "Unauthorized." }, { status: 401 });
  }

  const posts = await prisma.blogPost.findMany({ orderBy: { updatedAt: "desc" } });
  return NextResponse.json({ success: true, data: posts }, { headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: NextRequest) {
  if (!(await requireAdmin())) {
    return NextResponse.json({ success: false, message: "Unauthorized." }, { status: 401 });
  }

  try {
    const body = await request.json();
    const title = String(body.title ?? "").trim();
    const excerpt = String(body.excerpt ?? "").trim();
    const content = String(body.content ?? "").trim();
    const slug = makeSlug(String(body.slug ?? title));

    if (!title || !slug || !excerpt || !content) {
      return NextResponse.json(
        { success: false, message: "Title, slug, excerpt and content are required." },
        { status: 400 },
      );
    }

    const isPublished = body.isPublished === true;
    const post = await prisma.blogPost.create({
      data: {
        title,
        slug,
        excerpt,
        content,
        category: String(body.category ?? "Perspectives").trim() || "Perspectives",
        tags: getTags(body.tags),
        authorName: String(body.authorName ?? "EasyMaster Team").trim() || "EasyMaster Team",
        coverImageUrl: String(body.coverImageUrl ?? "").trim() || null,
        coverImagePublicId: String(body.coverImagePublicId ?? "").trim() || null,
        readTimeMinutes: Math.max(1, Number(body.readTimeMinutes) || 5),
        sortOrder: Number(body.sortOrder) || 0,
        isPublished,
        publishedAt: isPublished ? new Date() : null,
      },
    });

    return NextResponse.json({ success: true, data: post }, { status: 201 });
  } catch (error) {
    console.error("CREATE BLOG POST ERROR:", error);
    return NextResponse.json({ success: false, message: "Could not create blog post. Slugs must be unique." }, { status: 500 });
  }
}