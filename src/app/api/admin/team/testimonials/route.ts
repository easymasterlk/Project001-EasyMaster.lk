import { NextRequest, NextResponse } from "next/server";
import { prisma } from "../../../../../lib/prisma";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/* ======================================================
   GET TESTIMONIALS
====================================================== */

export async function GET() {
  try {
    const testimonials =
      await prisma.employeeTestimonial.findMany({
        orderBy: [
          {
            sortOrder: "asc",
          },
          {
            createdAt: "desc",
          },
        ],
      });

    return NextResponse.json({
      success: true,
      data: testimonials,
    });
  } catch (error) {
    console.error("GET TESTIMONIALS ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to load testimonials.",
      },
      {
        status: 500,
      }
    );
  }
}

/* ======================================================
   CREATE TESTIMONIAL
====================================================== */

export async function POST(request: NextRequest) {
  try {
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
      await prisma.employeeTestimonial.create({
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

    return NextResponse.json(
      {
        success: true,
        message: "Testimonial added successfully.",
        data: testimonial,
      },
      {
        status: 201,
      }
    );
  } catch (error) {
    console.error("CREATE TESTIMONIAL ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to create testimonial.",
      },
      {
        status: 500,
      }
    );
  }
}