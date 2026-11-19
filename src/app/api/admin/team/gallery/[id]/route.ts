import { NextRequest, NextResponse } from "next/server";
import { prisma } from "../../../../../../lib/prisma";

type Context = {
  params: Promise<{
    id: string;
  }>;
};

export async function PUT(
  request: NextRequest,
  { params }: Context
) {
  try {
    const { id } = await params;
    const body = await request.json();

    const item =
      await prisma.teamGalleryItem.update({
        where: { id },

        data: {
          title:
            body.title?.trim() || null,

          description:
            body.description?.trim() || null,

          category:
            body.category?.trim() || null,

          isPublished:
            typeof body.isPublished === "boolean"
              ? body.isPublished
              : undefined,

          sortOrder:
            body.sortOrder !== undefined
              ? Number(body.sortOrder)
              : undefined,
        },
      });

    return NextResponse.json({
      success: true,
      data: item,
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: "Failed to update gallery item.",
      },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: Context
) {
  try {
    const { id } = await params;

    await prisma.teamGalleryItem.delete({
      where: { id },
    });

    return NextResponse.json({
      success: true,
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: "Failed to delete gallery item.",
      },
      { status: 500 }
    );
  }
}