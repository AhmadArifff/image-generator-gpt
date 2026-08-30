import { Result } from "./result";

export interface CompilePromptOptions {
  model?: "ChatGPT" | "Midjourney" | "Flux";
  aspectRatio?: "1:1" | "16:9" | "9:16" | "4:5" | "21:9";
  variables?: Record<string, string>;
  modelTemplates?: Record<string, string>;
}

/**
 * Compiles a raw prompt template containing `[Variable]` placeholders with user values.
 * Applies model-specific post-processing (such as `--ar` flags for Midjourney).
 */
export function compilePrompt(
  template: string,
  options: CompilePromptOptions = {}
): Result<string> {
  if (!template || typeof template !== "string") {
    return Result.fail("Invalid or empty prompt template");
  }

  const { model = "ChatGPT", aspectRatio, variables = {}, modelTemplates } = options;

  // Use model-specific template override if provided
  let activeTemplate = template;
  if (modelTemplates) {
    const key = model.toLowerCase();
    if (modelTemplates[key] && modelTemplates[key].trim()) {
      activeTemplate = modelTemplates[key];
    }
  }

  // Replace each [Key] with corresponding variable value or retain default
  let compiled = activeTemplate.replace(/\[([^\]]+)\]/g, (match, key) => {
    const trimmedKey = key.trim();
    if (variables[trimmedKey] !== undefined && variables[trimmedKey].trim() !== "") {
      return variables[trimmedKey].trim();
    }
    return match; // Keep placeholder if no replacement provided
  });

  // Apply model-specific formatters
  if (model === "Midjourney" && aspectRatio) {
    if (!compiled.includes("--ar")) {
      compiled = `${compiled.trim()} --ar ${aspectRatio}`;
    }
  }

  return Result.ok(compiled.trim());
}
