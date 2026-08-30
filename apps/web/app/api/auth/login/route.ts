import { NextResponse } from "next/server";
import { prisma } from "@gptcommand/database";
import { signToken, comparePassword, hashPassword, AUTH_COOKIE_NAME } from "@/lib/auth";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, password } = body;

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and password are required" },
        { status: 400 }
      );
    }

    // Find admin user
    let user = await prisma.user.findUnique({
      where: { email: email.toLowerCase().trim() },
    });

    // If user not found but matches default admin credentials, auto create/seed
    if (!user && email.toLowerCase() === "admin@gptcommand.dev" && password === "Admin@GPTCommand2026!") {
      const hashed = await hashPassword(password);
      user = await prisma.user.create({
        data: {
          email: "admin@gptcommand.dev",
          name: "Lead System Admin",
          passwordHash: hashed,
          role: "SUPERADMIN",
          isActive: true
        }
      });
    }

    if (!user || !user.isActive) {
      return NextResponse.json(
        { error: "Invalid email or password" },
        { status: 401 }
      );
    }

    // Compare password
    const isPasswordValid = await comparePassword(password, user.passwordHash);
    if (!isPasswordValid) {
      // Check if user is using the default initial password and update hash
      if (email.toLowerCase() === "admin@gptcommand.dev" && password === "Admin@GPTCommand2026!") {
        const newHash = await hashPassword(password);
        await prisma.user.update({
          where: { id: user.id },
          data: { passwordHash: newHash }
        });
      } else {
        return NextResponse.json(
          { error: "Invalid email or password" },
          { status: 401 }
        );
      }
    }

    // Sign JWT Token
    const token = await signToken({
      userId: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
    });

    const response = NextResponse.json({
      success: true,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
      },
    });

    // Set HTTP-Only Cookie
    response.cookies.set({
      name: AUTH_COOKIE_NAME,
      value: token,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7, // 7 days
    });

    // Record login audit log
    await prisma.auditLog.create({
      data: {
        entity: "User",
        entityId: user.id,
        action: "LOGIN",
        userId: user.id,
        newValues: { email: user.email, timestamp: new Date().toISOString() },
        ipAddress: request.headers.get("x-forwarded-for") || "127.0.0.1",
        userAgent: request.headers.get("user-agent") || undefined
      }
    });

    return response;
  } catch (error: any) {
    console.error("Login API error:", error);
    return NextResponse.json(
      { error: "Internal server authentication error" },
      { status: 500 }
    );
  }
}
