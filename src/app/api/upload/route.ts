import { NextRequest, NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import fs from "fs";
import path from "path";
import crypto from "crypto";

const ALLOWED_MIME_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/svg+xml",
  "image/gif",
  "application/pdf",
];

const MAX_FILE_SIZE = 15 * 1024 * 1024; // 15MB

export async function POST(req: NextRequest) {
  try {
    // 1. Authorization check
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized - Admin session required" }, { status: 401 });
    }

    // 2. Parse FormData
    const formData = await req.formData();
    const file = formData.get("file") as File | null;
    const folderType = (formData.get("type") as string) || "general"; // projects, certificates, resume, general

    if (!file) {
      return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
    }

    // 3. Validation
    if (!ALLOWED_MIME_TYPES.includes(file.type)) {
      return NextResponse.json(
        { error: `File type ${file.type} is not permitted. Allowed: Images (PNG, JPG, WebP, SVG) and PDF.` },
        { status: 400 }
      );
    }

    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        { error: "File exceeds 15MB size limit." },
        { status: 400 }
      );
    }

    // 4. Save file to disk in public/uploads/<folderType>/
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const uploadsBase = path.join(process.cwd(), "public", "uploads", folderType);
    if (!fs.existsSync(uploadsBase)) {
      fs.mkdirSync(uploadsBase, { recursive: true });
    }

    const fileExt = path.extname(file.name) || (file.type === "application/pdf" ? ".pdf" : ".png");
    const uniqueHash = crypto.randomBytes(8).toString("hex");
    const sanitizedBase = path
      .basename(file.name, fileExt)
      .replace(/[^a-zA-Z0-9-_]/g, "_")
      .slice(0, 30);
    const filename = `${sanitizedBase}-${uniqueHash}${fileExt}`;
    const destinationPath = path.join(uploadsBase, filename);

    fs.writeFileSync(destinationPath, buffer);

    const publicUrl = `/uploads/${folderType}/${filename}`;

    return NextResponse.json({
      success: true,
      url: publicUrl,
      filename,
      originalName: file.name,
      size: file.size,
      mimeType: file.type,
      folderType,
    });
  } catch (error) {
    console.error("Upload error:", error);
    return NextResponse.json(
      { error: "Failed to process and store uploaded file." },
      { status: 500 }
    );
  }
}
