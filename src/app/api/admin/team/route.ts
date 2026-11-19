import { NextResponse } from "next/server";
import { prisma } from "../../../../lib/prisma";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function GET() {
  try {
    const [
      leadership,
      experts,
      departments,
      achievements,
      testimonials,
      gallery,
    ] = await Promise.all([
      prisma.teamMember.findMany({
        where: {
          type: "LEADERSHIP",
          isPublished: true,
        },

        orderBy: [
          {
            sortOrder: "asc",
          },
          {
            createdAt: "asc",
          },
        ],

        include: {
          department: true,
        },
      }),

      prisma.teamMember.findMany({
        where: {
          type: "EXPERT",
          isPublished: true,
        },

        orderBy: [
          {
            sortOrder: "asc",
          },
          {
            createdAt: "asc",
          },
        ],

        include: {
          department: true,
        },
      }),

      prisma.department.findMany({
        where: {
          isPublished: true,
        },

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
              members: {
                where: {
                  isPublished: true,
                },
              },
            },
          },
        },
      }),

      prisma.teamAchievement.findMany({
        where: {
          isPublished: true,
        },

        orderBy: [
          {
            sortOrder: "asc",
          },
          {
            createdAt: "asc",
          },
        ],
      }),

      prisma.employeeTestimonial.findMany({
        where: {
          isPublished: true,
        },

        orderBy: [
          {
            sortOrder: "asc",
          },
          {
            createdAt: "asc",
          },
        ],
      }),

      prisma.teamGalleryItem.findMany({
        where: {
          isPublished: true,
        },

        orderBy: [
          {
            sortOrder: "asc",
          },
          {
            createdAt: "desc",
          },
        ],
      }),
    ]);

    return NextResponse.json(
      {
        success: true,

        data: {
          leadership,
          experts,
          departments,
          achievements,
          testimonials,
          gallery,
        },
      },
      {
        status: 200,

        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  } catch (error) {
    console.error("PUBLIC TEAM ERROR:", error);

    return NextResponse.json(
      {
        success: false,

        data: {
          leadership: [],
          experts: [],
          departments: [],
          achievements: [],
          testimonials: [],
          gallery: [],
        },

        message: "Unable to load team information.",
      },
      {
        status: 500,
      }
    );
  }
}