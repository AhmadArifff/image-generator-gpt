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

    const body = await request.json().catch(() => ({}));
    const rejectionReason = body.rejectionReason || "Does not meet community prompt guidelines";

    const submission = await prisma.communitySubmission.update({
      where: { id: params.id },
      data: {
        status: "REJECTED",
        adminNote: rejectionReason,
        reviewedAt: new Date(),
      },
    });

    await prisma.auditLog.create({
      data: {
        entity: "CommunitySubmission",
        entityId: submission.id,
        action: "REJECT",
        newValues: { rejectionReason },
        userId: session.userId,
      },
    });

    return NextResponse.json({ success: true, message: "Submission rejected" });
  } catch (error: any) {
    return NextResponse.json({ error: "Failed to reject submission" }, { status: 500 });
  }
}
