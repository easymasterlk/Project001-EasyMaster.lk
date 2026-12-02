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
   UPDATE
====================================================== */

export async function PUT(
  request: NextRequest,
  { params }: Context
) {
  try {
    const { id } = await params;

    const body = await request.json();

    if (!body.employeeName?.trim()) {
      return NextResponse.json(
        {
          success: false,
          message: "Employee name is required.",
        },
        {
          status: 400,
        }
      );
    }

    if (!body.quote?.trim()) {
      return NextResponse.json(
        {
          success: false,
          message: "Testimonial is required.",
        },
        {
          status: 400,
        }
      );
    }

    const testimonial =
      await prisma.employeeTestimonial.update({
        where: {
          id,
        },

        data: {
          employeeName: body.employeeName.trim(),

          position: body.position?.trim() || null,

          quote: body.quote.trim(),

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
      });

    return NextResponse.json({
      success: true,
      message: "Testimonial updated successfully.",
      data: testimonial,
    });
  } catch (error) {
    console.error("UPDATE TESTIMONIAL ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to update testimonial.",
      },
      {
        status: 500,
      }
    );
  }
}

/* ======================================================
   SHOW / HIDE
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

    const testimonial =
      await prisma.employeeTestimonial.update({
        where: {
          id,
        },

        data: {
          isPublished: body.isPublished,
        },
      });

    return NextResponse.json({
      success: true,
      data: testimonial,
    });
  } catch (error) {
    console.error("PATCH TESTIMONIAL ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to update testimonial visibility.",
      },
      {
        status: 500,
      }
    );
  }
}

/* ======================================================
   DELETE
====================================================== */

export async function DELETE(
  request: NextRequest,
  { params }: Context
) {
  try {
    const { id } = await params;

    await prisma.employeeTestimonial.delete({
      where: {
        id,
      },
    });

    return NextResponse.json({
      success: true,
      message: "Testimonial deleted successfully.",
    });
  } catch (error) {
    console.error("DELETE TESTIMONIAL ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to delete testimonial.",
      },
      {
        status: 500,
      }
    );
  }
}