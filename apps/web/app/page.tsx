import React from "react";
import { prisma } from "@gptcommand/database";
import { CatalogView } from "@/components/CatalogView";
import type { CommandDTO } from "@gptcommand/shared";

export const revalidate = 60; // Revalidate every 60 seconds

export default async function HomePage() {
  let commands: CommandDTO[] = [];
  let categories: { id: string; name: string; slug: string }[] = [];

  try {
    const rawCategories = await prisma.category.findMany({
      where: { isActive: true },
      orderBy: { orderIndex: "asc" },
      select: { id: true, name: true, slug: true }
    });
    categories = rawCategories;

    const rawCommands = await prisma.command.findMany({
      where: { status: "PUBLISHED" },
      orderBy: { orderIndex: "asc" },
      include: {
        category: {
          select: { id: true, name: true, slug: true, iconName: true }
        },
        tags: {
          include: {
            tag: { select: { id: true, name: true, slug: true } }
          }
        }
      }
    });

    commands = rawCommands.map((cmd) => ({
      id: cmd.id,
      commandKey: cmd.commandKey,
      title: cmd.title,
      slug: cmd.slug,
      description: cmd.description,
      promptTemplate: cmd.promptTemplate,
      modelTemplates: cmd.modelTemplates as Record<string, string> | null,
      supportedModels: cmd.supportedModels,
      aspectRatioPresets: cmd.aspectRatioPresets,
      defaultParams: cmd.defaultParams as any,
      beforeImageUrl: cmd.beforeImageUrl,
      afterImageUrl: cmd.afterImageUrl,
      thumbnailUrl: cmd.thumbnailUrl,
      blurHash: cmd.blurHash,
      dominantColor: cmd.dominantColor,
      category: cmd.category,
      tags: cmd.tags,
      viewCount: cmd.viewCount,
      copyCount: cmd.copyCount,
      isFeatured: cmd.isFeatured,
      orderIndex: cmd.orderIndex,
      createdAt: cmd.createdAt.toISOString(),
      updatedAt: cmd.updatedAt.toISOString()
    }));
  } catch (error) {
    console.error("Failed to load commands from database:", error);
  }

  return (
    <CatalogView
      initialCommands={commands}
      categories={categories}
    />
  );
}
