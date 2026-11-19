
import { NextResponse } from "next/server";
import { prisma } from "../../../../lib/prisma";

type RouteContext = {
  params: Promise<{ slug: string }>;
};

export async function GET(
  _request: Request,
  { params }: RouteContext,
) {
  try {
    const { slug } = await params;

    const article = await prisma.newsArticle.findFirst({
      where: {
        slug,
        isPublished: true,
      },
    });

    if (!article) {
      return NextResponse.json(
        {
          success: false,
          message: "News article not found.",
        },
        { status: 404 },
      );
    }

    return NextResponse.json(
      { success: true, data: article },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    console.error("PUBLIC NEWS ARTICLE ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to load news article.",
      },
      { status: 500 },
    );
  }
}
