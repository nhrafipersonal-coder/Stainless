export type PageRoute =
  | 'home'
  | 'rescue'
  | 'services'
  | 'portfolio'
  | 'about'
  | 'order';

export type ServiceId =
  | 'vibe-rescue'
  | 'fullstack-web'
  | 'android-app'
  | 'database-security'
  | 'cloud-devops'
  | 'maintenance-sla';

export type ProjectStage =
  | 'scratch'
  | 'vibe-fix'
  | 'scale-existing';

export type UrgencyLevel = 'standard' | 'priority' | 'emergency';

export type OrderStatus =
  | 'Received — Pending Engineering Review'
  | 'Architecture Audit Scheduled'
  | 'In Active Engineering'
  | 'QA & Security Hardening'
  | 'Delivered — Spotless Production';

export interface ServiceOffering {
  id: ServiceId;
  indexLabel: string;
  title: string;
  shortTitle: string;
  summary: string;
  deliverables: string[];
  stack: string[];
  timeline: string;
  baseMinUsd: number;
  baseMaxUsd: number;
  baseDaysMin: number;
  baseDaysMax: number;
  featuredSpan?: boolean;
}

export interface ServiceTier {
  id: string;
  name: string;
  audience: string;
  priceRange: string;
  turnaround: string;
  description: string;
  highlights: string[];
  defaultServices: ServiceId[];
  defaultStage: ProjectStage;
  recommended?: boolean;
}

export interface ShowcaseSlide {
  id: string;
  category: string;
  title: string;
  subtitle: string;
  imageUrl?: string;
  imageAlt?: string;
  isComparisonSlide?: boolean;
  beforeMetrics: {
    label: string;
    value: string;
  }[];
  afterMetrics: {
    label: string;
    value: string;
  }[];
  beforeSummary: string[];
  afterSummary: string[];
  stackLine: string;
}

export interface CaseStudy {
  id: string;
  category: 'Vibe-Code Rescue' | 'Web & SaaS' | 'Android Apps' | 'Cloud & Security';
  title: string;
  clientType: string;
  duration: string;
  headlineMetric: string;
  summary: string;
  problem: string;
  strategy: string;
  outcome: string[];
  stack: string[];
  imageUrl?: string;
}

export interface CodeDiffSample {
  id: string;
  title: string;
  vulnerabilityTag: string;
  riskSummary: string;
  fixSummary: string;
  messyCode: string;
  cleanCode: string;
  impactMetric: string;
}

export interface OrderEstimatorInput {
  selectedServices: ServiceId[];
  stage: ProjectStage;
  urgency: UrgencyLevel;
  includeMaintenance: boolean;
}

export interface OrderEstimateResult {
  minUsd: number;
  maxUsd: number;
  minDays: number;
  maxDays: number;
  includedDeliverables: string[];
  bundleDiscountApplied: boolean;
  monthlyRetainerUsd: number;
}

export interface OrderFormValues {
  clientName: string;
  clientEmail: string;
  contactHandle: string;
  repoOrLiveUrl: string;
  projectBrief: string;
}

export interface ValidationErrors {
  selectedServices?: string;
  clientName?: string;
  clientEmail?: string;
  repoOrLiveUrl?: string;
  projectBrief?: string;
}

export interface ProjectOrderRecord {
  orderId: string;
  createdAt: string;
  status: OrderStatus;
  storageMode: 'firestore' | 'local-sandbox';
  selectedServices: ServiceId[];
  serviceTitles: string[];
  stage: ProjectStage;
  urgency: UrgencyLevel;
  includeMaintenance: boolean;
  estimate: OrderEstimateResult;
  clientName: string;
  clientEmail: string;
  contactHandle: string;
  repoOrLiveUrl: string;
  projectBrief: string;
}

export interface HealthQuizAnswer {
  questionId: string;
  selectedRiskPoints: number;
}

export interface HealthQuizResult {
  score: number;
  maxScore: number;
  healthPercent: number;
  tierLabel: 'Critical Rescue Required' | 'Moderate Refactor Needed' | 'Production Tuning Recommended';
  recommendedServices: ServiceId[];
  summary: string;
}
