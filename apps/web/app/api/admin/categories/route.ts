import { NextResponse } from "next/server";
import { prisma } from "@gptcommand/database";
import { getSession } from "@/lib/auth";
import { CategorySchema } from "@gptcommand/shared";

export async function GET() {
  try {
    const categories = await prisma.category.findMany({
      orderBy: { orderIndex: "asc" },
      include: {
        _count: { select: { commands: true } },
      },
    });
    return NextResponse.json({ categories });
  } catch (error: any) {
    return NextResponse.json({ error: "Failed to fetch categories" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const json = await request.json();
    const validated = CategorySchema.safeParse(json);

    if (!validated.success) {
      return NextResponse.json(
        { error: "Validation failed", details: validated.error.flatten() },
        { status: 400 }
      );
    }

    const category = await prisma.category.create({
      data: validated.data,
    });

    await prisma.auditLog.create({
      data: {
        entity: "Category",
        entityId: category.id,
        action: "CREATE",
        newValues: category as any,
        userId: session.userId,
      },
    });

    return NextResponse.json({ success: true, category }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to create category" }, { status: 500 });
  }
}
