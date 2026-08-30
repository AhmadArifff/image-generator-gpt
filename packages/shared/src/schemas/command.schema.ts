import { z } from "zod";

export const ParameterSchema = z.object({
  key: z.string().min(1, "Key is required"),
  label: z.string().min(1, "Label is required"),
  default: z.string().default(""),
  options: z.array(z.string()).optional()
});

export const CreateCommandSchema = z.object({
  commandKey: z.string().regex(/^\/[a-zA-Z0-9_\-]+$/, "Command key must start with / and contain only alphanumeric characters"),
  title: z.string().min(3, "Title must be at least 3 characters"),
  slug: z.string().min(2, "Slug must be at least 2 characters"),
  description: z.string().optional().default(""),
  promptTemplate: z.string().min(5, "Prompt template must be at least 5 characters"),
  modelTemplates: z.record(z.string()).optional(),
  supportedModels: z.array(z.string()).default(["ChatGPT", "Midjourney", "Flux"]),
  aspectRatioPresets: z.array(z.string()).default(["1:1", "16:9", "9:16", "4:5"]),
  defaultParams: z.array(ParameterSchema).default([]),
  beforeImageUrl: z.string().url("Valid Before image URL is required"),
  afterImageUrl: z.string().url("Valid After image URL is required"),
  thumbnailUrl: z.string().url().optional(),
  blurHash: z.string().optional(),
  dominantColor: z.string().regex(/^#[0-9A-Fa-f]{6}$/, "Must be valid hex color").optional(),
  categoryId: z.string().min(1, "Valid category ID is required"),
  status: z.enum(["DRAFT", "PUBLISHED", "ARCHIVED"]).default("PUBLISHED"),
  isFeatured: z.boolean().default(false),
  orderIndex: z.number().int().default(0),
  tagIds: z.array(z.string()).default([])
});

export const UpdateCommandSchema = CreateCommandSchema.partial().extend({
  changelogNote: z.string().optional()
});

export const CategorySchema = z.object({
  name: z.string().min(2, "Name is required"),
  slug: z.string().min(2, "Slug is required"),
  description: z.string().optional(),
  iconName: z.string().optional(),
  orderIndex: z.number().int().default(0),
  isActive: z.boolean().default(true)
});

export const TagSchema = z.object({
  name: z.string().min(1, "Name is required"),
  slug: z.string().min(1, "Slug is required")
});

export const CreateSubmissionSchema = z.object({
  commandKey: z.string().regex(/^\/[a-zA-Z0-9_\-]+$/, "Command key must start with /"),
  title: z.string().min(3, "Title is required"),
  promptTemplate: z.string().min(5, "Prompt template is required"),
  categoryId: z.string().optional(),
  modelTarget: z.string().default("CHATGPT"),
  submitterName: z.string().optional().default("Anonymous Creator"),
  submitterEmail: z.string().email().optional().or(z.literal("")),
  exampleImageUrl: z.string().url().optional().or(z.literal(""))
});

export const CommunitySubmissionSchema = CreateSubmissionSchema;

export type CreateCommandInput = z.infer<typeof CreateCommandSchema>;
export type UpdateCommandInput = z.infer<typeof UpdateCommandSchema>;
export type CategoryInput = z.infer<typeof CategorySchema>;
export type TagInput = z.infer<typeof TagSchema>;
export type CreateSubmissionInput = z.infer<typeof CreateSubmissionSchema>;
export type CommunitySubmissionInput = z.infer<typeof CommunitySubmissionSchema>;
