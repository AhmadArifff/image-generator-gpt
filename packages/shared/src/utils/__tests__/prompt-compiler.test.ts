import { describe, it, expect } from "vitest";
import { compilePrompt, extractVariables } from "../prompt-compiler";

describe("Prompt Compiler Utility", () => {
  it("should extract variable keys wrapped in square brackets", () => {
    const template = "Create an exploded view of [Subject] with [Lighting] and [Resolution] details.";
    const vars = extractVariables(template);
    expect(vars).toEqual(["Subject", "Lighting", "Resolution"]);
  });

  it("should substitute variables correctly for ChatGPT", () => {
    const template = "Create an exploded view of [Subject] with [Lighting] background.";
    const result = compilePrompt(template, {
      variables: { Subject: "Mechanical Wristwatch", Lighting: "Studio softbox" },
      model: "CHATGPT",
    });

    expect(result.isSuccess).toBe(true);
    expect(result.data).toBe("Create an exploded view of Mechanical Wristwatch with Studio softbox background.");
  });

  it("should append aspect ratio and version parameter for Midjourney", () => {
    const template = "Intricate blueprint schematic of [Subject]";
    const result = compilePrompt(template, {
      variables: { Subject: "Cyberpunk Drone" },
      model: "MIDJOURNEY",
      aspectRatio: "16:9",
    });

    expect(result.isSuccess).toBe(true);
    expect(result.data).toContain("--ar 16:9");
    expect(result.data).toContain("--v 6.0");
  });

  it("should handle missing variables by keeping fallback placeholder", () => {
    const template = "Isometric cutaway of [Subject] in [Style]";
    const result = compilePrompt(template, {
      variables: { Subject: "Coffee Machine" },
      model: "CHATGPT",
    });

    expect(result.isSuccess).toBe(true);
    expect(result.data).toBe("Isometric cutaway of Coffee Machine in [Style]");
  });
});
