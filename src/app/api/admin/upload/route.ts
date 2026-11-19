import { NextRequest, NextResponse } from "next/server";
import cloudinary from "../../../../lib/cloudinary";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();

    const file = formData.get("file") as File | null;
    const folder =
      (formData.get("folder") as string) ||
      "easymaster/team";

    if (!file) {
      return NextResponse.json(
        {
          success: false,
          message: "No file selected.",
        },
        { status: 400 }
      );
    }

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
      "video/mp4",
      "video/webm",
    ];

    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Only JPG, PNG, WEBP, MP4 and WEBM files are allowed.",
        },
        { status: 400 }
      );
    }

    const maxSize = 20 * 1024 * 1024;

    if (file.size > maxSize) {
      return NextResponse.json(
        {
          success: false,
          message: "File size must be below 20MB.",
        },
        { status: 400 }
      );
    }

    const bytes = await file.arrayBuffer();

    const buffer = Buffer.from(bytes);

    const resourceType =
      file.type.startsWith("video/")
        ? "video"
        : "image";

    const result = await new Promise<any>(
      (resolve, reject) => {
        const uploadStream =
          cloudinary.uploader.upload_stream(
            {
              folder,
              resource_type: resourceType,
            },
            (error, result) => {
              if (error) {
                reject(error);
                return;
              }

              resolve(result);
            }
          );

        uploadStream.end(buffer);
      }
    );

    return NextResponse.json({
      success: true,

      data: {
        url: result.secure_url,
        publicId: result.public_id,
        resourceType:
          result.resource_type,
      },
    });
  } catch (error) {
    console.error(
      "CLOUDINARY UPLOAD ERROR:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        message: "File upload failed.",
      },
      { status: 500 }
    );
  }
}