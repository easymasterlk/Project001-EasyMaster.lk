import { NextRequest, NextResponse } from "next/server";
import { prisma } from "../.././../../../lib/prisma";

export async function GET() {
  try {
    const gallery =
      await prisma.teamGalleryItem.findMany({
        orderBy: {
          sortOrder: "asc",
        },
      });

    return NextResponse.json({
      success: true,
      data: gallery,
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: "Failed to load gallery.",
      },
      { status: 500 }
    );
  }
}

export async function POST(
  request: NextRequest
) {
  try {
    const body = await request.json();

    if (
      !body.mediaUrl ||
      !body.mediaPublicId
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Media upload is required.",
        },
        { status: 400 }
      );
    }

    const item =
      await prisma.teamGalleryItem.create({
        data: {
          title:
            body.title?.trim() || null,

          description:
            body.description?.trim() || null,

          mediaType:
            body.mediaType === "VIDEO"
              ? "VIDEO"
              : "IMAGE",

          mediaUrl:
            body.mediaUrl,

          mediaPublicId:
            body.mediaPublicId,

          category:
            body.category?.trim() || null,

          isPublished:
            typeof body.isPublished === "boolean"
              ? body.isPublished
              : true,

          sortOrder:
            Number(body.sortOrder) || 0,
        },
      });

    return NextResponse.json(
      {
        success: true,
        data: item,
      },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: "Failed to create gallery item.",
      },
      { status: 500 }
    );
  }
}