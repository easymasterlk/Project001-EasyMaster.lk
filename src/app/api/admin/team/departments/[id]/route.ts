import { NextRequest, NextResponse } from "next/server";
import { prisma } from "../../../../../../lib/prisma";

type Context = {
  params: Promise<{
    id: string;
  }>;
};

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export async function PUT(
  request: NextRequest,
  { params }: Context
) {
  try {
    const { id } = await params;
    const body = await request.json();

    const department = await prisma.department.update({
      where: { id },

      data: {
        name: body.name?.trim(),
        slug: body.name
          ? slugify(body.name)
          : undefined,
        description: body.description?.trim(),
        iconName: body.iconName?.trim() || null,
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
      data: department,
    });
  } catch (error) {
    console.error("UPDATE DEPARTMENT ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to update department.",
      },
      { status: 500 }
    );
  }
}

export async function PATCH(
  request: NextRequest,
  { params }: Context
) {
  try {
    const { id } = await params;
    const body = await request.json();

    const department = await prisma.department.update({
      where: { id },

      data: {
        isPublished:
          typeof body.isPublished === "boolean"
            ? body.isPublished
            : undefined,
      },
    });

    return NextResponse.json({
      success: true,
      data: department,
    });
  } catch (error) {
    console.error("PATCH DEPARTMENT ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to update department.",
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

    await prisma.department.delete({
      where: { id },
    });

    return NextResponse.json({
      success: true,
      message: "Department deleted successfully.",
    });
  } catch (error) {
    console.error("DELETE DEPARTMENT ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to delete department.",
      },
      { status: 500 }
    );
  }
}