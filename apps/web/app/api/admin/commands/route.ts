import { NextResponse } from "next/server";
import { prisma } from "@gptcommand/database";
import { getSession } from "@/lib/auth";
import { CreateCommandSchema } from "@gptcommand/shared";

export async function GET() {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const commands = await prisma.command.findMany({
      orderBy: { orderIndex: "asc" },
      include: {
        category: { select: { id: true, name: true, slug: true } },
        tags: { include: { tag: true } },
        createdBy: { select: { id: true, name: true, email: true } },
      },
    });

    return NextResponse.json({ commands });
  } catch (error: any) {
    console.error("Admin GET commands error:", error);
    return NextResponse.json({ error: "Failed to fetch commands" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const json = await request.json();
    const validated = CreateCommandSchema.safeParse(json);

    if (!validated.success) {
      return NextResponse.json(
        { error: "Validation failed", details: validated.error.flatten() },
        { status: 400 }
      );
    }

    const { tagIds, ...data } = validated.data;

    // Check duplicate key
    const existing = await prisma.command.findUnique({
      where: { commandKey: data.commandKey },
    });
    if (existing) {
      return NextResponse.json(
        { error: `Command key ${data.commandKey} already exists` },
        { status: 400 }
      );
    }

    const command = await prisma.command.create({
      data: {
        ...data,
        createdById: session.userId,
        promptVersions: {
          create: {
            versionNumber: 1,
            promptTemplate: data.promptTemplate,
            modelTemplates: data.modelTemplates as any,
            changelogNote: "Initial creation via Admin CMS",
            createdById: session.userId,
          },
        },
        tags: {
          create: tagIds.map((tagId) => ({
            tag: { connect: { id: tagId } },
          })),
        },
      },
      include: { category: true, tags: { include: { tag: true } } },
    });

    // Record Audit Log
    await prisma.auditLog.create({
      data: {
        entity: "Command",
        entityId: command.id,
        action: "CREATE",
        newValues: command as any,
        userId: session.userId,
        ipAddress: request.headers.get("x-forwarded-for") || "127.0.0.1",
        userAgent: request.headers.get("user-agent") || undefined,
      },
    });

    return NextResponse.json({ success: true, command }, { status: 201 });
  } catch (error: any) {
    console.error("Admin POST command error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to create command" },
      { status: 500 }
    );
  }
}
