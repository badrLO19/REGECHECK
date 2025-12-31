import { z } from "zod";

export const RiskCategories = [
  "chemical",
  "mechanical",
  "electrical",
  "fire",
  "ergonomic",
  "psychosocial",
  "noise_vibration",
  "radiation",
  "environment",
] as const;

export const Domains = [
  "construction",
  "manufacturing",
  "logistics",
  "rail",
  "offices",
  "chemical",
] as const;

export const ActivityTypes = [
  "welding",
  "lifting",
  "confined_spaces",
  "waste_handling",
  "noise",
  "chemical_storage",
  "working_at_height",
  "maintenance",
  "combustion",
  "office",
] as const;

export const Roles = [
  "Employer",
  "HSE Manager",
  "Site Manager",
  "Worker",
  "Contractor",
  "CSE",
  "Occupational Doctor",
  "Environmental Manager",
] as const;

export const CompanySizes = ["SME", "Large"] as const;

export const CertificationTags = [
  "ISO45001",
  "ISO14001",
  "NonCertified",
] as const;

export const UserContextSchema = z.object({
  country: z.string().default("France"),
  region: z.string().optional(),
  domain: z.enum(Domains),
  activityTypes: z.array(z.enum(ActivityTypes)).min(1),
  siteContext: z.array(z.string()).optional(),
  riskCategories: z.array(z.enum(RiskCategories)).min(1),
  roles: z.array(z.enum(Roles)).min(1),
  companySize: z.enum(CompanySizes),
  certifications: z.array(z.enum(CertificationTags)).optional(),
});

export type UserContext = z.infer<typeof UserContextSchema>;

export const ObligationSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string(),
  frequency: z.string(),
  triggers: z.array(z.string()).default([]),
  responsibleRole: z.string(),
});

export type Obligation = z.infer<typeof ObligationSchema>;

export const RecommendationSchema = z.object({
  id: z.string(),
  description: z.string(),
  controls: z.array(z.string()).default([]),
  checklist: z.array(z.string()).default([]),
});

export type Recommendation = z.infer<typeof RecommendationSchema>;

export const EvidenceSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string(),
  templateUrl: z.string().optional(),
});

export type Evidence = z.infer<typeof EvidenceSchema>;

export const SourceSchema = z.object({
  id: z.string(),
  authority: z.string(),
  url: z.string().url(),
  publishedAt: z.string().optional(),
});

export type Source = z.infer<typeof SourceSchema>;

export const RegulatoryItemSchema = z.object({
  id: z.string(),
  title: z.string(),
  jurisdiction: z.string(),
  domain: z.string(),
  activityTags: z.array(z.string()),
  riskTags: z.array(z.string()),
  obligations: z.array(ObligationSchema),
  recommendations: z.array(RecommendationSchema),
  evidence: z.array(EvidenceSchema),
  sourceUrl: z.string(),
  sourceAuthority: z.string(),
  lastCheckedAt: z.string(),
  summary: z.string(),
  applicabilityRules: z.record(z.string(), z.any()),
});

export type RegulatoryItem = z.infer<typeof RegulatoryItemSchema>;

export const CheckResultSchema = z.object({
  items: z.array(RegulatoryItemSchema),
  reasoning: z.array(
    z.object({
      itemId: z.string(),
      rationale: z.string(),
      matchedCriteria: z.array(z.string()),
    })
  ),
});

export type CheckResult = z.infer<typeof CheckResultSchema>;
