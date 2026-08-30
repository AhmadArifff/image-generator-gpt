import { NextResponse } from "next/server";
import { prisma } from "@gptcommand/database";

export async function POST(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const updated = await prisma.command.update({
      where: { id: params.id },
      data: { copyCount: { increment: 1 } },
      select: { id: true, copyCount: true },
    });

    return NextResponse.json({ success: true, copyCount: updated.copyCount });
  } catch (error) {
    return NextResponse.json({ error: "Failed to increment copy counter" }, { status: 500 });
  }
}
