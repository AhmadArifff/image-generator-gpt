import { NextResponse } from "next/server";
import { prisma } from "@gptcommand/database";
import { getSession } from "@/lib/auth";
import { TagSchema } from "@gptcommand/shared";

export async function GET() {
  try {
    const tags = await prisma.tag.findMany({
      orderBy: { name: "asc" },
      include: {
        _count: { select: { commands: true } },
      },
    });
    return NextResponse.json({ tags });
  } catch (error: any) {
    return NextResponse.json({ error: "Failed to fetch tags" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const json = await request.json();
    const validated = TagSchema.safeParse(json);

    if (!validated.success) {
      return NextResponse.json(
        { error: "Validation failed", details: validated.error.flatten() },
        { status: 400 }
      );
    }

    const tag = await prisma.tag.create({
      data: validated.data,
    });

    await prisma.auditLog.create({
      data: {
        entity: "Tag",
        entityId: tag.id,
        action: "CREATE",
        newValues: tag as any,
        userId: session.userId,
      },
    });

    return NextResponse.json({ success: true, tag }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to create tag" }, { status: 500 });
  }
}
