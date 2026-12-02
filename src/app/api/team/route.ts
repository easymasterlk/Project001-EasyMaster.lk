import { NextResponse } from "next/server";
import { prisma } from "../../../lib/prisma";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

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
      /* ========================================
         LEADERSHIP
      ======================================== */

      prisma.teamMember.findMany({
        where: {
          type: "LEADERSHIP",
          isPublished: true,
        },

        include: {
          department: true,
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

      /* ========================================
         EXPERTS
      ======================================== */

      prisma.teamMember.findMany({
        where: {
          type: "EXPERT",
          isPublished: true,
        },

        include: {
          department: true,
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

      /* ========================================
         DEPARTMENTS
      ======================================== */

      prisma.department.findMany({
        where: {
          isPublished: true,
        },

        include: {
          _count: {
            select: {
              members: true,
            },
          },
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

      /* ========================================
         ACHIEVEMENTS
      ======================================== */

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

      /* ========================================
         TESTIMONIALS
      ======================================== */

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

      /* ========================================
         GALLERY
      ======================================== */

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
    console.error("PUBLIC TEAM API ERROR:", error);

    return NextResponse.json(
      {
        success: false,

        message: "Failed to load team information.",

        data: {
          leadership: [],
          experts: [],
          departments: [],
          achievements: [],
          testimonials: [],
          gallery: [],
        },
      },
      {
        status: 500,
      }
    );
  }
}