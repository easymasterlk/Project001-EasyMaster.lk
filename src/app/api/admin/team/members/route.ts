import { NextRequest, NextResponse } from "next/server";
import { prisma } from "../../../../../lib/prisma";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/* ======================================================
   GET ALL TEAM MEMBERS
====================================================== */

export async function GET() {
  try {
    const members = await prisma.teamMember.findMany({
      orderBy: [
        {
          sortOrder: "asc",
        },
        {
          createdAt: "desc",
        },
      ],

      include: {
        department: true,
      },
    });

    return NextResponse.json({
      success: true,
      data: members,
    });
  } catch (error) {
    console.error("GET TEAM MEMBERS ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to load team members.",
      },
      {
        status: 500,
      }
    );
  }
}

/* ======================================================
   CREATE TEAM MEMBER
====================================================== */

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    if (!body.name?.trim()) {
      return NextResponse.json(
        {
          success: false,
          message: "Team member name is required.",
        },
        {
          status: 400,
        }
      );
    }

    if (!body.position?.trim()) {
      return NextResponse.json(
        {
          success: false,
          message: "Position is required.",
        },
        {
          status: 400,
        }
      );
    }

    if (!body.shortBio?.trim()) {
      return NextResponse.json(
        {
          success: false,
          message: "Short introduction is required.",
        },
        {
          status: 400,
        }
      );
    }

    const member = await prisma.teamMember.create({
      data: {
        name: body.name.trim(),

        position: body.position.trim(),

        type:
          body.type === "LEADERSHIP"
            ? "LEADERSHIP"
            : "EXPERT",

        departmentId: body.departmentId || null,

        experienceYears: Number(body.experienceYears) || 0,

        shortBio: body.shortBio.trim(),

        specialization: body.specialization?.trim() || null,

        skills: Array.isArray(body.skills)
          ? body.skills
              .map((skill: string) => skill.trim())
              .filter(Boolean)
          : [],

        linkedinUrl: body.linkedinUrl?.trim() || null,

        imageUrl: body.imageUrl || null,

        imagePublicId: body.imagePublicId || null,

        imagePositionX: Math.min(
          100,
          Math.max(0, Number(body.imagePositionX) || 50)
        ),

        imagePositionY: Math.min(
          100,
          Math.max(0, Number(body.imagePositionY) || 50)
        ),

        imageZoom: Math.min(
          200,
          Math.max(100, Number(body.imageZoom) || 100)
        ),

        isPublished:
          typeof body.isPublished === "boolean"
            ? body.isPublished
            : true,

        sortOrder: Number(body.sortOrder) || 0,
      },

      include: {
        department: true,
      },
    });

    return NextResponse.json(
      {
        success: true,
        message: "Team member added successfully.",
        data: member,
      },
      {
        status: 201,
      }
    );
  } catch (error) {
    console.error("CREATE TEAM MEMBER ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to create team member.",
      },
      {
        status: 500,
      }
    );
  }
}