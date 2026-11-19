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

    const achievement =
      await prisma.teamAchievement.update({
        where: { id },

        data: {
          title: body.title?.trim(),
          value: body.value?.trim(),

          description:
            body.description?.trim() || null,

          iconName:
            body.iconName?.trim() || null,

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
      data: achievement,
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: "Failed to update achievement.",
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

    await prisma.teamAchievement.delete({
      where: { id },
    });

    return NextResponse.json({
      success: true,
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: "Failed to delete achievement.",
      },
      { status: 500 }
    );
  }
}