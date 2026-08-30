import { NextResponse } from "next/server";
import { prisma } from "@gptcommand/database";
import { getSession } from "@/lib/auth";

export async function POST(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const submission = await prisma.communitySubmission.findUnique({
      where: { id: params.id },
    });

    if (!submission) {
      return NextResponse.json({ error: "Submission not found" }, { status: 404 });
    }

    // Default category fallback
    const defaultCategory = await prisma.category.findFirst();
    const categoryId = defaultCategory?.id || "";

    const slug = submission.commandKey.replace("/", "").toLowerCase().replace(/[^a-z0-9]+/g, "-");
    const defaultImage = submission.referenceUrl || "https://images.unsplash.com/photo-1579783902614-a3fb3927b675?w=1000&auto=format&fit=crop&q=80";

    // 1. Create published Command
    const command = await prisma.command.create({
      data: {
        commandKey: submission.commandKey,
        title: submission.title,
        slug,
        categoryId: categoryId,
        description: submission.description || `Community prompt submitted by ${submission.authorName}`,
        promptTemplate: submission.promptTemplate,
        beforeImageUrl: defaultImage,
        afterImageUrl: defaultImage,
        status: "PUBLISHED",
        createdById: session.userId,
        defaultParams: [{ key: "Subject", label: "Subject", default: "" }],
      },
    });

    // 2. Update Submission Status
    await prisma.communitySubmission.update({
      where: { id: params.id },
      data: {
        status: "APPROVED",
        reviewedAt: new Date(),
        adminNote: `Approved and published by ${session.name}`,
      },
    });

    // 3. Record Audit Log
    await prisma.auditLog.create({
      data: {
        entity: "CommunitySubmission",
        entityId: submission.id,
        action: "APPROVE_AND_PUBLISH",
        newValues: { commandId: command.id, commandKey: command.commandKey },
        userId: session.userId,
      },
    });

    return NextResponse.json({ success: true, command });
  } catch (error: any) {
    console.error("Approve submission error:", error);
    return NextResponse.json({ error: error.message || "Failed to approve submission" }, { status: 500 });
  }
}
