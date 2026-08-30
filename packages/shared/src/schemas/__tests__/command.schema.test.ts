import { describe, it, expect } from "vitest";
import { CreateCommandSchema, CreateSubmissionSchema } from "../command.schema";

describe("Zod Validation Schemas", () => {
  it("should validate a correct CreateCommand payload", () => {
    const payload = {
      commandKey: "/explodedview",
      title: "Exploded View Technical Diagram",
      slug: "exploded-view",
      categoryId: "cat_12345",
      description: "Detailed exploded mechanical diagram",
      promptTemplate: "Exploded parts of [Subject]",
      beforeImageUrl: "https://images.unsplash.com/photo-1",
      afterImageUrl: "https://images.unsplash.com/photo-2",
      tagIds: ["tag_1", "tag_2"],
    };

    const result = CreateCommandSchema.safeParse(payload);
    expect(result.success).toBe(true);
  });

  it("should fail validation if commandKey does not start with /", () => {
    const payload = {
      commandKey: "explodedview", // Missing leading slash
      title: "Exploded View",
      slug: "exploded-view",
      categoryId: "cat_12345",
      promptTemplate: "Prompt template",
      beforeImageUrl: "https://images.unsplash.com/photo-1",
      afterImageUrl: "https://images.unsplash.com/photo-2",
    };

    const result = CreateCommandSchema.safeParse(payload);
    expect(result.success).toBe(false);
  });

  it("should validate a community submission payload", () => {
    const submission = {
      commandKey: "/origami",
      title: "Paper Origami Art",
      promptTemplate: "Origami [Subject] folding style",
      submitterName: "John Doe",
      modelTarget: "CHATGPT",
    };

    const result = CreateSubmissionSchema.safeParse(submission);
    expect(result.success).toBe(true);
  });
});
