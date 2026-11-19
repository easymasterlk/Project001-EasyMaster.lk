import {
  NextRequest,
  NextResponse,
} from "next/server";

import { prisma } from "../../../../../lib/prisma";

export const dynamic = "force-dynamic";

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export async function GET() {
  try {
    const departments =
      await prisma.department.findMany({
        orderBy: [
          {
            sortOrder: "asc",
          },
          {
            createdAt: "asc",
          },
        ],

        include: {
          _count: {
            select: {
              members: true,
            },
          },
        },
      });

    return NextResponse.json({
      success: true,
      data: departments,
    });
  } catch (error) {
    console.error(
      "GET DEPARTMENTS ERROR:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        message:
          "Failed to load departments.",
      },
      {
        status: 500,
      }
    );
  }
}

export async function POST(
  request: NextRequest
) {
  try {
    const body = await request.json();

    if (
      !body.name?.trim() ||
      !body.description?.trim()
    ) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Department name and description are required.",
        },
        {
          status: 400,
        }
      );
    }

    const department =
      await prisma.department.create({
        data: {
          name: body.name.trim(),

          slug: slugify(
            body.name
          ),

          description:
            body.description.trim(),

          iconName:
            body.iconName?.trim() ||
            null,

          isPublished:
            typeof body.isPublished ===
            "boolean"
              ? body.isPublished
              : true,

          sortOrder:
            Number(
              body.sortOrder
            ) || 0,
        },
      });

    return NextResponse.json(
      {
        success: true,
        message:
          "Department created successfully.",
        data: department,
      },
      {
        status: 201,
      }
    );
  } catch (error) {
    console.error(
      "CREATE DEPARTMENT ERROR:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        message:
          "Failed to create department.",
      },
      {
        status: 500,
      }
    );
  }
}