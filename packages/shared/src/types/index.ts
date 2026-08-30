export interface PromptParameter {
  key: string;
  label: string;
  default: string;
  options?: string[];
}

export type AIModelType = "ChatGPT" | "Midjourney" | "Flux";
export type AspectRatioType = "1:1" | "16:9" | "9:16" | "4:5" | "21:9";
export type ComparisonViewMode = "slider" | "peek" | "side-by-side";

export interface CommandDTO {
  id: string;
  commandKey: string;
  title: string;
  slug: string;
  description: string;
  promptTemplate: string;
  modelTemplates?: Record<string, string> | null;
  supportedModels: string[];
  aspectRatioPresets: string[];
  defaultParams: PromptParameter[];
  beforeImageUrl: string;
  afterImageUrl: string;
  thumbnailUrl?: string | null;
  blurHash?: string | null;
  dominantColor?: string | null;
  category: {
    id: string;
    name: string;
    slug: string;
    iconName?: string | null;
  };
  tags: {
    tag: {
      id: string;
      name: string;
      slug: string;
    };
  }[];
  viewCount: number;
  copyCount: number;
  isFeatured: boolean;
  orderIndex: number;
  createdAt: string;
  updatedAt: string;
}
