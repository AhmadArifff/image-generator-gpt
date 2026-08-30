import { NextResponse } from "next/server";
import { prisma } from "@gptcommand/database";
import { getSession } from "@/lib/auth";
import { UpdateCommandSchema } from "@gptcommand/shared";

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const command = await prisma.command.findUnique({
      where: { id: params.id },
      include: {
        category: true,
        tags: { include: { tag: true } },
        promptVersions: { orderBy: { versionNumber: "desc" } },
      },
    });

    if (!command) {
      return NextResponse.json({ error: "Command not found" }, { status: 404 });
    }

    return NextResponse.json({ command });
  } catch (error: any) {
    return NextResponse.json({ error: "Failed to fetch command" }, { status: 500 });
  }
}

export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const json = await request.json();
    const validated = UpdateCommandSchema.safeParse(json);

    if (!validated.success) {
      return NextResponse.json(
        { error: "Validation failed", details: validated.error.flatten() },
        { status: 400 }
      );
    }

    const { tagIds, changelogNote, ...data } = validated.data;

    const oldCommand = await prisma.command.findUnique({
      where: { id: params.id },
    });

    if (!oldCommand) {
      return NextResponse.json({ error: "Command not found" }, { status: 404 });
    }

    const isPromptChanged = data.promptTemplate && data.promptTemplate !== oldCommand.promptTemplate;
    const nextVersion = isPromptChanged ? oldCommand.revisionVersion + 1 : oldCommand.revisionVersion;

    const updated = await prisma.command.update({
      where: { id: params.id },
      data: {
        ...data,
        revisionVersion: nextVersion,
        ...(tagIds
          ? {
              tags: {
                deleteMany: {},
                create: tagIds.map((tagId) => ({
                  tag: { connect: { id: tagId } },
                })),
              },
            }
          : {}),
        ...(isPromptChanged
          ? {
              promptVersions: {
                create: {
                  versionNumber: nextVersion,
                  promptTemplate: data.promptTemplate!,
                  modelTemplates: data.modelTemplates as any,
                  changelogNote: changelogNote || `Revision v${nextVersion}`,
                  createdById: session.userId,
                },
              },
            }
          : {}),
      },
      include: { category: true, tags: { include: { tag: true } } },
    });

    // Record Audit Log
    await prisma.auditLog.create({
      data: {
        entity: "Command",
        entityId: updated.id,
        action: "UPDATE",
        oldValues: oldCommand as any,
        newValues: updated as any,
        userId: session.userId,
        ipAddress: request.headers.get("x-forwarded-for") || "127.0.0.1",
        userAgent: request.headers.get("user-agent") || undefined,
      },
    });

    return NextResponse.json({ success: true, command: updated });
  } catch (error: any) {
    console.error("Admin PUT command error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to update command" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const command = await prisma.command.findUnique({
      where: { id: params.id },
    });

    if (!command) {
      return NextResponse.json({ error: "Command not found" }, { status: 404 });
    }

    // Soft delete / archive
    const archived = await prisma.command.update({
      where: { id: params.id },
      data: { status: "ARCHIVED" },
    });

    await prisma.auditLog.create({
      data: {
        entity: "Command",
        entityId: command.id,
        action: "ARCHIVE",
        oldValues: command as any,
        newValues: archived as any,
        userId: session.userId,
        ipAddress: request.headers.get("x-forwarded-for") || "127.0.0.1",
        userAgent: request.headers.get("user-agent") || undefined,
      },
    });

    return NextResponse.json({ success: true, message: "Command archived successfully" });
  } catch (error: any) {
    return NextResponse.json({ error: "Failed to archive command" }, { status: 500 });
  }
}
