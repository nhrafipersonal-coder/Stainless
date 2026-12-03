import {
  HealthQuizAnswer,
  HealthQuizResult,
  OrderEstimateResult,
  OrderEstimatorInput,
  ProjectStage,
  ServiceId,
  ServiceOffering,
  UrgencyLevel,
} from '../types';

export const SERVICE_OFFERINGS: ServiceOffering[] = [
  {
    id: 'vibe-rescue',
    indexLabel: '01',
    title: 'Vibe-Code Rescue',
    shortTitle: 'Vibe-Code Rescue',
    summary: 'Fix broken AI Studio, Cursor, Lovable, or Bolt apps fast.',
    deliverables: [
      'Full code audit & cleanup',
      'Secret leak & auth fixes',
      'Clean TypeScript refactor',
    ],
    stack: ['TypeScript', 'React', 'Next.js', 'Node.js'],
    timeline: '3–10 days',
    baseMinUsd: 650,
    baseMaxUsd: 1600,
    baseDaysMin: 3,
    baseDaysMax: 10,
    featuredSpan: true,
  },
  {
    id: 'fullstack-web',
    indexLabel: '02',
    title: 'Full-Stack Websites & SaaS',
    shortTitle: 'Full-Stack Web',
    summary: 'Fast SaaS apps, dashboards, ERPs, and portals built from scratch.',
    deliverables: [
      'Clean responsive UI',
      'Typed API & user roles',
      'Payments & live deploy',
    ],
    stack: ['Next.js', 'React', 'Node.js', '.NET'],
    timeline: '2–5 weeks',
    baseMinUsd: 1800,
    baseMaxUsd: 4800,
    baseDaysMin: 14,
    baseDaysMax: 35,
    featuredSpan: true,
  },
  {
    id: 'android-app',
    indexLabel: '03',
    title: 'Android Apps',
    shortTitle: 'Android Apps',
    summary: 'Play Store-ready native Android apps with offline sync.',
    deliverables: [
      'Signed Play Store AAB',
      'Offline SQLite sync',
      'Push alerts & fast UI',
    ],
    stack: ['Kotlin', 'Flutter', 'Room DB', 'FCM'],
    timeline: '2–6 weeks',
    baseMinUsd: 2100,
    baseMaxUsd: 5400,
    baseDaysMin: 14,
    baseDaysMax: 40,
  },
  {
    id: 'database-security',
    indexLabel: '04',
    title: 'Database & Security',
    shortTitle: 'Database & Security',
    summary: 'Speed up slow queries and block SQL injection, IDOR, and leaks.',
    deliverables: [
      'Indexed DB schema',
      'OWASP Top 10 fixes',
      'Strict role permissions',
    ],
    stack: ['PostgreSQL', 'SQL Server', 'Firestore', 'OWASP'],
    timeline: '4–12 days',
    baseMinUsd: 750,
    baseMaxUsd: 2200,
    baseDaysMin: 4,
    baseDaysMax: 12,
  },
  {
    id: 'cloud-devops',
    indexLabel: '05',
    title: 'Cloud & Server Setup',
    shortTitle: 'Cloud & DevOps',
    summary: 'Docker, Linux hardening, SSL, CI/CD, and daily backups.',
    deliverables: [
      'Hardened cloud VPS',
      'Zero-downtime Docker CI/CD',
      'Auto SSL & backups',
    ],
    stack: ['Docker', 'AWS / GCP', 'Linux', 'Nginx'],
    timeline: '3–8 days',
    baseMinUsd: 550,
    baseMaxUsd: 1500,
    baseDaysMin: 3,
    baseDaysMax: 8,
  },
  {
    id: 'maintenance-sla',
    indexLabel: '06',
    title: 'Monthly Care & SLA',
    shortTitle: 'Maintenance SLA',
    summary: '24h bug fixes, security patches, and verified backups.',
    deliverables: [
      '24h priority bug fixes',
      'Monthly security patches',
      'Backup & uptime checks',
    ],
    stack: ['24h SLA', 'Backups', 'Patching'],
    timeline: 'Monthly',
    baseMinUsd: 450,
    baseMaxUsd: 950,
    baseDaysMin: 2,
    baseDaysMax: 5,
  },
];

const STAGE_MULTIPLIERS: Record<ProjectStage, number> = {
  scratch: 1.0,
  'vibe-fix': 0.88,
  'scale-existing': 0.95,
};

const URGENCY_MULTIPLIERS: Record<
  UrgencyLevel,
  { price: number; time: number }
> = {
  standard: { price: 1.0, time: 1.0 },
  priority: { price: 1.22, time: 0.72 },
  emergency: { price: 1.45, time: 0.5 },
};

export function calculateOrderEstimate(
  input: OrderEstimatorInput
): OrderEstimateResult {
  const uniqueServices = Array.from(new Set(input.selectedServices));
  if (uniqueServices.length === 0) {
    return {
      minUsd: 0,
      maxUsd: 0,
      minDays: 0,
      maxDays: 0,
      includedDeliverables: [],
      bundleDiscountApplied: false,
      monthlyRetainerUsd: input.includeMaintenance ? 450 : 0,
    };
  }

  const offerings = uniqueServices
    .map((id) => SERVICE_OFFERINGS.find((item) => item.id === id))
    .filter((item): item is ServiceOffering => Boolean(item));

  let rawMinUsd = 0;
  let rawMaxUsd = 0;
  let maxSingleDaysMin = 0;
  let maxSingleDaysMax = 0;
  let extraParallelDays = 0;

  for (const service of offerings) {
    rawMinUsd += service.baseMinUsd;
    rawMaxUsd += service.baseMaxUsd;
    if (service.baseDaysMax > maxSingleDaysMax) {
      maxSingleDaysMax = service.baseDaysMax;
      maxSingleDaysMin = service.baseDaysMin;
    }
    extraParallelDays += Math.round(service.baseDaysMin * 0.35);
  }

  // Parallel engineering tracks overlap; avoid linear summation of days
  const combinedDaysMin = Math.max(
    2,
    maxSingleDaysMin + Math.max(0, extraParallelDays - Math.round(maxSingleDaysMin * 0.35))
  );
  const combinedDaysMax = Math.max(
    combinedDaysMin + 2,
    maxSingleDaysMax + Math.round(extraParallelDays * 0.8)
  );

  const stageFactor = STAGE_MULTIPLIERS[input.stage];
  const urgencyFactor = URGENCY_MULTIPLIERS[input.urgency];
  const bundleDiscountApplied = offerings.length >= 2;
  const bundleFactor = bundleDiscountApplied ? 0.9 : 1.0;

  const roundTo50 = (val: number) => Math.round(val / 50) * 50;

  const minUsd = Math.max(
    450,
    roundTo50(rawMinUsd * stageFactor * urgencyFactor.price * bundleFactor)
  );
  const maxUsd = Math.max(
    minUsd + 250,
    roundTo50(rawMaxUsd * stageFactor * urgencyFactor.price * bundleFactor)
  );

  const minDays = Math.max(2, Math.round(combinedDaysMin * urgencyFactor.time));
  const maxDays = Math.max(minDays + 1, Math.round(combinedDaysMax * urgencyFactor.time));

  const deliverables = new Set<string>([
    'Clean modular source code ownership (Git handover)',
    'OWASP security verification & secret hygiene check',
  ]);

  if (
    uniqueServices.includes('fullstack-web') ||
    uniqueServices.includes('database-security')
  ) {
    deliverables.add('Indexed DB schema & parameterized query layer');
  }
  if (uniqueServices.includes('cloud-devops')) {
    deliverables.add('Dockerized CI/CD deployment & SSL hardening');
  }
  if (uniqueServices.includes('android-app')) {
    deliverables.add('Signed Play Store AAB build & offline sync verification');
  }
  if (uniqueServices.includes('vibe-rescue')) {
    deliverables.add('Reverse-engineered architecture map & regression fixes');
  }
  if (input.includeMaintenance || uniqueServices.includes('maintenance-sla')) {
    deliverables.add('Monthly uptime monitoring, daily backups & priority patching');
  }

  const monthlyRetainerUsd =
    input.includeMaintenance || uniqueServices.includes('maintenance-sla')
      ? 450
      : 0;

  return {
    minUsd,
    maxUsd,
    minDays,
    maxDays,
    includedDeliverables: Array.from(deliverables),
    bundleDiscountApplied,
    monthlyRetainerUsd,
  };
}

export function evaluateAppHealthQuiz(
  answers: HealthQuizAnswer[]
): HealthQuizResult {
  const maxScore = 25;
  const totalRisk = answers.reduce(
    (sum, item) => sum + Math.max(0, Math.min(5, item.selectedRiskPoints)),
    0
  );
  const clampedRisk = Math.min(maxScore, totalRisk);
  const healthPercent = Math.max(
    8,
    Math.round(((maxScore - clampedRisk) / maxScore) * 100)
  );

  if (healthPercent < 48) {
    return {
      score: clampedRisk,
      maxScore,
      healthPercent,
      tierLabel: 'Critical Rescue Required',
      recommendedServices: ['vibe-rescue', 'database-security', 'cloud-devops'],
      summary:
        'Your current codebase shows high-severity architectural or security risk (exposed keys, fragile auth, or unindexed queries). Start with a Vibe-Code Rescue Sprint before adding new features.',
    };
  }

  if (healthPercent < 78) {
    return {
      score: clampedRisk,
      maxScore,
      healthPercent,
      tierLabel: 'Moderate Refactor Needed',
      recommendedServices: ['vibe-rescue', 'database-security'],
      summary:
        'Core features are working, but technical debt and missing guardrails will cause regressions under real user traffic. A targeted refactor and database hardening pass will stabilize production.',
    };
  }

  return {
    score: clampedRisk,
    maxScore,
    healthPercent,
    tierLabel: 'Production Tuning Recommended',
    recommendedServices: ['cloud-devops', 'maintenance-sla'],
    summary:
      'Your foundation is relatively healthy. Lock in automated CI/CD, off-site backups, and an ongoing maintenance SLA to guarantee 99.9% uptime as traffic scales.',
  };
}
