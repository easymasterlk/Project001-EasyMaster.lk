
import { NextResponse } from "next/server";
import { prisma } from "../../../lib/prisma";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category");
    const search = searchParams.get("search")?.trim();

    const articles = await prisma.newsArticle.findMany({
      where: {
        isPublished: true,
        ...(category && category !== "All"
          ? { category }
          : {}),
        ...(search
          ? {
              OR: [
                {
                  title: {
                    contains: search,
                    mode: "insensitive",
                  },
                },
                {
                  excerpt: {
                    contains: search,
                    mode: "insensitive",
                  },
                },
                {
                  tags: {
                    has: search.toLowerCase(),
                  },
                },
              ],
            }
          : {}),
      },
      orderBy: [
        { publishedAt: "desc" },
        { sortOrder: "asc" },
      ],
    });

    return NextResponse.json(
      { success: true, data: articles },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    console.error("PUBLIC NEWS ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to load news articles.",
      },
      { status: 500 },
    );
  }
}
