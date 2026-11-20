import { NextRequest, NextResponse } from "next/server";
import { LoginSchema } from "@/schemas";
import prisma from "@/lib/prisma";
import { verifyPassword, createSessionToken, SESSION_COOKIE_NAME, hashPassword } from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const result = LoginSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { error: "Validation error", details: result.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const { email, password } = result.data;
    const defaultEmail = process.env.ADMIN_EMAIL || "admin@vighneshkulkarni.dev";
    const defaultPassword = process.env.ADMIN_PASSWORD || "Admin@Vighnesh2026!";

    let user = null;
    let isValid = false;

    // 1. Try querying PostgreSQL via Prisma
    try {
      user = await prisma.adminUser.findUnique({
        where: { email: email.toLowerCase() },
      });

      if (user) {
        isValid = await verifyPassword(password, user.passwordHash);
      }
    } catch (dbError) {
      console.warn("Database lookup failed, checking initial default admin credential fallback:", (dbError as Error).message);
    }

    // 2. Resilient initial setup fallback if database is not yet seeded
    if (!user && email.toLowerCase() === defaultEmail.toLowerCase()) {
      if (password === defaultPassword) {
        isValid = true;
        user = {
          id: "default-admin-id",
          email: defaultEmail,
          name: "Vighnesh Kulkarni",
          role: "SUPER_ADMIN",
        };

        // Try creating in DB if DB is actually alive
        try {
          const passwordHash = await hashPassword(defaultPassword);
          await prisma.adminUser.upsert({
            where: { email: defaultEmail },
            update: {},
            create: {
              email: defaultEmail,
              name: "Vighnesh Kulkarni",
              passwordHash,
              role: "SUPER_ADMIN",
            },
          });
        } catch {
          // Ignored if DB offline
        }
      }
    }

    if (!isValid || !user) {
      return NextResponse.json(
        { error: "Invalid email or password" },
        { status: 401 }
      );
    }

    // Create secure session token
    const token = await createSessionToken({
      userId: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
    });

    const response = NextResponse.json({
      success: true,
      message: "Authentication successful",
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
      },
    });

    // Set HttpOnly session cookie
    response.cookies.set({
      name: SESSION_COOKIE_NAME,
      value: token,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7, // 7 days
    });

    return response;
  } catch (error) {
    console.error("Login route error:", error);
    return NextResponse.json(
      { error: "Internal server error during authentication" },
      { status: 500 }
    );
  }
}
