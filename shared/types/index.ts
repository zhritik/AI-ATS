import { z } from 'zod';

// Tech Level Enum
export const TechLevelSchema = z.enum(['low', 'mid', 'high']);
export type TechLevel = z.infer<typeof TechLevelSchema>;

// AT Category Enum
export const CategorySchema = z.enum([
  'reading',
  'writing', 
  'communication',
  'access',
  'organization',
  'math',
  'memory',
  'attention'
]);
export type Category = z.infer<typeof CategorySchema>;

// Recommendation Schema
export const RecommendationSchema = z.object({
  id: z.string(),
  category: CategorySchema,
  techLevel: TechLevelSchema,
  tools: z.array(z.string()),
  rationale: z.string(),
  implementationNotes: z.string().optional(),
});

export type Recommendation = z.infer<typeof RecommendationSchema>;

// Quick Mode Request Schema
export const QuickModeRequestSchema = z.object({
  description: z.string().min(10, 'Description must be at least 10 characters'),
});

export type QuickModeRequest = z.infer<typeof QuickModeRequestSchema>;

// SETT Framework Schema
export const SETTSchema = z.object({
  student: z.string().optional(),
  environment: z.string().optional(),
  tasks: z.string().optional(),
  tools: z.string().optional(),
});

export type SETT = z.infer<typeof SETTSchema>;

// Expert Mode Request Schema
export const ExpertModeRequestSchema = z.object({
  sett: SETTSchema,
});

export type ExpertModeRequest = z.infer<typeof ExpertModeRequestSchema>;

// API Response Schema
export const APIResponseSchema = z.object({
  summary: z.string(),
  recommendations: z.array(RecommendationSchema),
  implementationPlan: z.array(z.string()),
  followUp: z.array(z.string()),
  mode: z.enum(['quick', 'expert']),
  timestamp: z.string(),
});

export type APIResponse = z.infer<typeof APIResponseSchema>;

// Knowledge Base Tool Schema
export const KnowledgeBaseToolSchema = z.object({
  name: z.string(),
  category: CategorySchema,
  techLevel: TechLevelSchema,
  description: z.string(),
  cost: z.string().optional(),
  availability: z.string().optional(),
  pros: z.array(z.string()).optional(),
  cons: z.array(z.string()).optional(),
});

export type KnowledgeBaseTool = z.infer<typeof KnowledgeBaseToolSchema>;

// Knowledge Base Schema
export const KnowledgeBaseSchema = z.object({
  categories: z.record(CategorySchema, z.object({
    lowTech: z.array(KnowledgeBaseToolSchema),
    midTech: z.array(KnowledgeBaseToolSchema),
    highTech: z.array(KnowledgeBaseToolSchema),
  })),
});

export type KnowledgeBase = z.infer<typeof KnowledgeBaseSchema>;
