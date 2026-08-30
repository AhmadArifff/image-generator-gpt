import { NextResponse } from "next/server";
import { prisma } from "@gptcommand/database";
import { CreateSubmissionSchema } from "@gptcommand/shared";

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const validated = CreateSubmissionSchema.safeParse(json);

    if (!validated.success) {
      return NextResponse.json(
        { error: "Validation failed", details: validated.error.flatten() },
        { status: 400 }
      );
    }

    const { commandKey, title, promptTemplate, submitterName, submitterEmail, exampleImageUrl } = validated.data;

    // Create submission record matching Prisma schema
    const submission = await prisma.communitySubmission.create({
      data: {
        commandKey: commandKey.startsWith("/") ? commandKey : `/${commandKey}`,
        title,
        description: `Community prompt submitted by ${submitterName || "Anonymous"}`,
        promptTemplate,
        authorName: submitterName || "Anonymous Creator",
        authorEmail: submitterEmail || undefined,
        referenceUrl: exampleImageUrl || undefined,
        status: "PENDING",
      },
    });

    return NextResponse.json({
      success: true,
      message: "Thank you! Your prompt has been submitted for admin review.",
      submission: {
        id: submission.id,
        commandKey: submission.commandKey,
        title: submission.title,
      },
    }, { status: 201 });
  } catch (error: any) {
    console.error("Community submit error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to submit prompt" },
      { status: 500 }
    );
  }
}
