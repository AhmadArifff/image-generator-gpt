import { Result } from "./result";

export interface CompilePromptOptions {
  model?: "ChatGPT" | "Midjourney" | "Flux" | string;
  aspectRatio?: "1:1" | "16:9" | "9:16" | "4:5" | "21:9" | string;
  variables?: Record<string, string>;
  modelTemplates?: Record<string, string>;
  commandKey?: string;
  includeCommandPrefix?: boolean;
}

/**
 * Extracts variable names inside brackets [Variable] from a template string.
 */
export function extractVariables(template: string): string[] {
  if (!template || typeof template !== "string") return [];
  const matches = template.match(/\[([^\]]+)\]/g);
  if (!matches) return [];
  return Array.from(new Set(matches.map((m) => m.slice(1, -1).trim())));
}

/**
 * Compiles a raw prompt template containing `[Variable]` placeholders with user values.
 * Automatically prefixes the slash command key (e.g. `/crosssection`) by default for seamless ChatGPT/AI execution.
 * Applies model-specific post-processing (such as `--ar` flags for Midjourney).
 */
export function compilePrompt(
  template: string,
  options: CompilePromptOptions = {}
): Result<string> {
  if (!template || typeof template !== "string") {
    return Result.fail("Invalid or empty prompt template");
  }

  const {
    model = "ChatGPT",
    aspectRatio,
    variables = {},
    modelTemplates,
    commandKey,
    includeCommandPrefix = true,
  } = options;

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
  if (model.toUpperCase() === "MIDJOURNEY") {
    if (aspectRatio && !compiled.includes("--ar")) {
      compiled = `${compiled.trim()} --ar ${aspectRatio}`;
    }
    if (!compiled.includes("--v")) {
      compiled = `${compiled.trim()} --v 6.0`;
    }
  }

  // Ensure slash command prefix is attached if commandKey is provided and not already present
  if (includeCommandPrefix && commandKey) {
    const prefix = commandKey.startsWith("/") ? commandKey : `/${commandKey}`;
    if (!compiled.startsWith(prefix)) {
      compiled = `${prefix} ${compiled.trim()}`;
    }
  }

  return Result.ok(compiled.trim());
}
