import { NextRequest, NextResponse } from "next/server";
import { prisma } from "../../../../../lib/prisma";

export async function GET() {
  try {
    const achievements =
      await prisma.teamAchievement.findMany({
        orderBy: {
          sortOrder: "asc",
        },
      });

    return NextResponse.json({
      success: true,
      data: achievements,
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: "Failed to load achievements.",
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

    const achievement =
      await prisma.teamAchievement.create({
        data: {
          title: body.title.trim(),
          value: body.value.trim(),

          description:
            body.description?.trim() || null,

          iconName:
            body.iconName?.trim() || null,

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
        data: achievement,
      },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: "Failed to create achievement.",
      },
      { status: 500 }
    );
  }
}