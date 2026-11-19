import { NextRequest, NextResponse } from "next/server";
import { prisma } from "../../../../../../lib/prisma";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Context = {
  params: Promise<{
    id: string;
  }>;
};

/* ======================================================
   UPDATE TEAM MEMBER
====================================================== */

export async function PUT(
  request: NextRequest,
  { params }: Context
) {
  try {
    const { id } = await params;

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

    const member = await prisma.teamMember.update({
      where: {
        id,
      },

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

    return NextResponse.json({
      success: true,
      message: "Team member updated successfully.",
      data: member,
    });
  } catch (error) {
    console.error("UPDATE TEAM MEMBER ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to update team member.",
      },
      {
        status: 500,
      }
    );
  }
}

/* ======================================================
   SHOW / HIDE TEAM MEMBER
====================================================== */

export async function PATCH(
  request: NextRequest,
  { params }: Context
) {
  try {
    const { id } = await params;

    const body = await request.json();

    if (typeof body.isPublished !== "boolean") {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid visibility value.",
        },
        {
          status: 400,
        }
      );
    }

    const member = await prisma.teamMember.update({
      where: {
        id,
      },

      data: {
        isPublished: body.isPublished,
      },

      include: {
        department: true,
      },
    });

    return NextResponse.json({
      success: true,
      message: member.isPublished
        ? "Team member is now visible."
        : "Team member is now hidden.",
      data: member,
    });
  } catch (error) {
    console.error("PATCH TEAM MEMBER ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to update team member visibility.",
      },
      {
        status: 500,
      }
    );
  }
}

/* ======================================================
   DELETE TEAM MEMBER
====================================================== */

export async function DELETE(
  request: NextRequest,
  { params }: Context
) {
  try {
    const { id } = await params;

    await prisma.teamMember.delete({
      where: {
        id,
      },
    });

    return NextResponse.json({
      success: true,
      message: "Team member deleted successfully.",
    });
  } catch (error) {
    console.error("DELETE TEAM MEMBER ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to delete team member.",
      },
      {
        status: 500,
      }
    );
  }
}