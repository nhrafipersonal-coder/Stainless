import {
  CaseStudy,
  CodeDiffSample,
  ServiceTier,
  ShowcaseSlide,
} from '../types';

export const SHOWCASE_SLIDES: ShowcaseSlide[] = [
  {
    id: 'vibe-rescue-case',
    category: 'Vibe-Code Rescue',
    title: 'Broken AI App → Fast Production SaaS',
    subtitle: 'Fixed leaked keys, slow SQL, and broken login in 7 days.',
    isComparisonSlide: true,
    beforeMetrics: [
      { label: 'API Speed', value: '2,840 ms' },
      { label: 'Security Flaws', value: '11 Open' },
      { label: 'Bundle Size', value: '3.4 MB' },
      { label: 'Stability', value: 'Crashes' },
    ],
    afterMetrics: [
      { label: 'API Speed', value: '45 ms' },
      { label: 'Security Flaws', value: '0 Found' },
      { label: 'Bundle Size', value: '410 KB' },
      { label: 'Uptime', value: '99.98%' },
    ],
    beforeSummary: [
      'Secret keys leaked in frontend',
      'Raw SQL open to injection',
      'Admin routes unprotected',
    ],
    afterSummary: [
      'Keys moved to secure backend',
      'Fast indexed PostgreSQL queries',
      'Role-checked API endpoints',
    ],
    stackLine: 'React · TypeScript · Node.js · PostgreSQL',
  },
  {
    id: 'android-fintech-case',
    category: 'Android App',
    title: 'Offline-First Android Delivery App',
    subtitle: 'Play Store-ready Kotlin app that never drops offline scans.',
    imageUrl: '/src/assets/images/showcase_android_app_1796234065115.jpg',
    imageAlt: 'Android smartphone displaying logistics and fintech dashboard',
    beforeMetrics: [
      { label: 'Crash-Free', value: '84.2%' },
      { label: 'Offline Sync', value: 'Data Loss' },
      { label: 'Launch Time', value: '4.6 sec' },
      { label: 'Play Store', value: 'Rejected' },
    ],
    afterMetrics: [
      { label: 'Crash-Free', value: '99.94%' },
      { label: 'Offline Sync', value: 'Auto-Sync' },
      { label: 'Launch Time', value: '0.8 sec' },
      { label: 'Play Store', value: 'Live' },
    ],
    beforeSummary: [
      'Lost scans when signal dropped',
      'Plaintext tokens on device',
      'UI froze during PDF export',
    ],
    afterSummary: [
      'Local Room DB auto-syncs online',
      'Encrypted Android Keystore auth',
      'Approved Play Store AAB release',
    ],
    stackLine: 'Kotlin · Jetpack Compose · Room DB · FCM',
  },
  {
    id: 'enterprise-erp-case',
    category: 'Web & ERP',
    title: 'Multi-Warehouse ERP & Live KPIs',
    subtitle: 'Replaced 14 spreadsheets with one real-time web portal.',
    imageUrl: '/src/assets/images/showcase_enterprise_erp_1796234065379.jpg',
    imageAlt: 'Studio monitor showing enterprise KPI analytics dashboard',
    beforeMetrics: [
      { label: 'Reports', value: '6 Hours' },
      { label: 'Query Speed', value: '14.2 sec' },
      { label: 'Permissions', value: 'Shared Login' },
      { label: 'Audit Logs', value: 'None' },
    ],
    afterMetrics: [
      { label: 'Reports', value: 'Instant' },
      { label: 'Query Speed', value: '38 ms' },
      { label: 'Permissions', value: 'Role-Based' },
      { label: 'Audit Logs', value: 'Full History' },
    ],
    beforeSummary: [
      'Teams overwrote stock counts',
      'No branch data separation',
      'Broken manual CSV exports',
    ],
    afterSummary: [
      'Safe stock locking transactions',
      'Branch-scoped user roles',
      'Instant PDF & CSV exports',
    ],
    stackLine: 'Next.js · TypeScript · PostgreSQL · Redis',
  },
  {
    id: 'cloud-devops-case',
    category: 'Cloud & DevOps',
    title: 'Zero-Downtime Docker Cloud Setup',
    subtitle: 'Automated deploys, firewall rules, and hourly DB backups.',
    imageUrl: '/src/assets/images/showcase_cloud_devops_1796234065504.jpg',
    imageAlt: 'Server rack blades with optical fiber lines',
    beforeMetrics: [
      { label: 'Deploy Downtime', value: '25 Min' },
      { label: 'Backups', value: 'Manual' },
      { label: 'Open Ports', value: '14 Exposed' },
      { label: 'SSL', value: 'Expired' },
    ],
    afterMetrics: [
      { label: 'Deploy Downtime', value: '0 Sec' },
      { label: 'Backups', value: 'Hourly Auto' },
      { label: 'Open Ports', value: 'Locked Down' },
      { label: 'SSL', value: 'Auto-Renew' },
    ],
    beforeSummary: [
      'Manual SSH file edits on server',
      'Root password exposed to bots',
      'No rollback if deploy failed',
    ],
    afterSummary: [
      'Clean Docker blue-green deploys',
      'Firewall + SSH key-only access',
      'Encrypted hourly S3 snapshots',
    ],
    stackLine: 'Docker · GitHub Actions · Ubuntu · Nginx',
  },
];

export const ENGINEERING_PROCESS = [
  {
    step: '01',
    title: 'Code Audit',
    duration: 'Day 1–2',
    description: 'We find every bug, security leak, and slow query.',
  },
  {
    step: '02',
    title: 'DB & Architecture',
    duration: 'Day 2–4',
    description: 'We design clean tables, indexes, and typed APIs.',
  },
  {
    step: '03',
    title: 'Clean Rebuild',
    duration: 'Core Sprint',
    description: 'We refactor messy code into secure, modular files.',
  },
  {
    step: '04',
    title: 'Cloud Launch',
    duration: 'Pre-Launch',
    description: 'Docker, SSL, firewall, CI/CD, and automated backups.',
  },
  {
    step: '05',
    title: 'Handover & Care',
    duration: 'Launch+',
    description: '100% Git repo ownership plus optional monthly SLA.',
  },
];

export const SERVICE_TIERS: ServiceTier[] = [
  {
    id: 'tier-rescue',
    name: 'Vibe-Code Rescue',
    audience: 'Broken AI or legacy apps',
    priceRange: '$650 – $1,600',
    turnaround: '3–10 days',
    description: 'Fix bugs, patch leaks, and deploy cleanly.',
    highlights: [
      'Secret leak & auth fixes',
      'Database & API bug repair',
      'Clean TypeScript refactor',
      'Live production deploy',
    ],
    defaultServices: ['vibe-rescue', 'database-security'],
    defaultStage: 'vibe-fix',
  },
  {
    id: 'tier-launch',
    name: 'Web or Android Launch',
    audience: 'New revenue-ready products',
    priceRange: '$1,800 – $5,400',
    turnaround: '2–5 weeks',
    description: 'Complete Web SaaS or Play Store Android app.',
    highlights: [
      'Custom Web UI or Android app',
      'PostgreSQL / Firestore + Auth',
      'Docker cloud + CI/CD setup',
      '100% source code ownership',
    ],
    defaultServices: ['fullstack-web', 'database-security', 'cloud-devops'],
    defaultStage: 'scratch',
    recommended: true,
  },
  {
    id: 'tier-enterprise',
    name: 'Full Suite + SLA',
    audience: 'Web + Android + Managed Cloud',
    priceRange: '$4,500+',
    turnaround: '4–8 weeks',
    description: 'Multi-platform build with security & 24h support.',
    highlights: [
      'Web portal + Android app',
      'OWASP security audit',
      'Hourly backups & monitoring',
      '24h priority bug-free SLA',
    ],
    defaultServices: [
      'fullstack-web',
      'android-app',
      'database-security',
      'cloud-devops',
      'maintenance-sla',
    ],
    defaultStage: 'scale-existing',
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'cs-lovable-rescue',
    category: 'Vibe-Code Rescue',
    title: 'SaaS Booking App Rescued in 7 Days',
    clientType: 'Healthcare SaaS · UK',
    duration: '7 Days',
    headlineMetric: '11 Leaks Fixed · 96% Faster',
    summary: 'Turned a crashing AI prototype into a fast multi-tenant portal.',
    problem: 'Leaked emails, fake webhook checks, and 2.8s slow queries.',
    strategy: 'Moved logic to server routes, indexed SQL, added JWT roles.',
    outcome: [
      'Latency dropped 2,840ms → 45ms',
      '0 OWASP critical issues',
      'Clean Git repo + test suite',
    ],
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Docker'],
    imageUrl: '/src/assets/images/showcase_enterprise_erp_1796234065379.jpg',
  },
  {
    id: 'cs-android-courier',
    category: 'Android Apps',
    title: 'Offline-First Android Courier App',
    clientType: 'Logistics Fleet · UAE',
    duration: '4 Weeks',
    headlineMetric: '99.94% Crash-Free · Play Live',
    summary: 'Native Kotlin driver app that works inside zero-signal zones.',
    problem: 'Old hybrid app lost scans offline and failed Play Store review.',
    strategy: 'Room SQLite offline queue + WorkManager sync + Keystore auth.',
    outcome: [
      'Play Store approved first try',
      '0 lost scans across 18k parcels',
      'Cold start cut 4.6s → 0.8s',
    ],
    stack: ['Kotlin', 'Compose', 'Room DB', 'FCM'],
    imageUrl: '/src/assets/images/showcase_android_app_1796234065115.jpg',
  },
  {
    id: 'cs-erp-kpi',
    category: 'Web & SaaS',
    title: 'Warehouse ERP & KPI Portal',
    clientType: 'Wholesale Group · US',
    duration: '5 Weeks',
    headlineMetric: '38 ms Queries · 14 Sheets Gone',
    summary: 'One live portal for stock, orders, and margins for 65 staff.',
    problem: 'Conflicting Excel files caused stock-outs and zero audit trail.',
    strategy: 'ACID PostgreSQL stock locks, branch roles, and fast data tables.',
    outcome: [
      'Saved 18 hrs/week of manual work',
      'Zero inventory oversells',
      'Full price & stock audit trail',
    ],
    stack: ['React', 'TypeScript', '.NET', 'PostgreSQL'],
    imageUrl: '/src/assets/images/studio_engineering_desk_1796234066563.jpg',
  },
  {
    id: 'cs-cloud-hardening',
    category: 'Cloud & Security',
    title: 'Docker CI/CD & Server Hardening',
    clientType: 'Fintech Platform · EU',
    duration: '6 Days',
    headlineMetric: '0-Sec Deploys · Hourly Backups',
    summary: 'Automated Docker pipeline replacing risky manual SSH updates.',
    problem: '25-min deploy downtime, expired SSL, and untested backups.',
    strategy: 'Hardened Ubuntu, Docker blue-green deploys, and auto S3 backups.',
    outcome: [
      'Zero-downtime Git deploys',
      'Hourly encrypted DB snapshots',
      'Passed enterprise security check',
    ],
    stack: ['Docker', 'GitHub Actions', 'Nginx', 'AWS'],
    imageUrl: '/src/assets/images/showcase_cloud_devops_1796234065504.jpg',
  },
];

export const CODE_DIFF_SAMPLES: CodeDiffSample[] = [
  {
    id: 'diff-secrets',
    title: 'Leaked Keys & Fake Client Auth',
    vulnerabilityTag: 'Critical Security Leak',
    riskSummary: 'Secrets in VITE_ vars are visible to anyone in DevTools.',
    fixSummary: 'Moved secrets to backend and checked real user roles.',
    impactMetric: '100% Secret Isolation',
    messyCode: `// BEFORE: Key leaked in browser
const API_KEY = import.meta.env.VITE_ADMIN_SECRET;

export async function deleteInvoice(id: string) {
  return fetch('/api/invoices/delete', {
    headers: { 'x-admin-secret': API_KEY },
    body: JSON.stringify({ id, isAdmin: true })
  });
}`,
    cleanCode: `// AFTER: Verified server role
export async function deleteInvoiceHandler(req: AuthRequest, res: Response) {
  const { id } = DeleteSchema.parse(req.body);
  const user = await verifySession(req.headers.authorization);
  if (!user || user.role !== 'ADMIN') return res.status(403).end();

  await invoiceRepo.deleteOwned(id, user.orgId);
  return res.json({ deleted: true });
}`,
  },
  {
    id: 'diff-sql',
    title: 'SQL Injection & Slow Loop Queries',
    vulnerabilityTag: 'Injection + Slow DB',
    riskSummary: 'Raw string SQL lets attackers dump data; loops kill speed.',
    fixSummary: 'Single parameterized JOIN query with proper DB indexes.',
    impactMetric: '2,400ms → 34ms',
    messyCode: `// BEFORE: Unsafe SQL + N+1 loop
const orders = await db.query(
  \`SELECT * FROM orders WHERE status = '\${req.query.status}'\`
);
for (const o of orders.rows) {
  o.items = await db.query(\`SELECT * FROM items WHERE order_id = \${o.id}\`);
}`,
    cleanCode: `// AFTER: Safe parameterized JOIN
const { rows } = await db.query(
  \`SELECT o.id, o.status, json_agg(i.*) AS items
   FROM orders o
   LEFT JOIN items i ON i.order_id = o.id
   WHERE o.org_id = $1 AND ($2::text IS NULL OR o.status = $2)
   GROUP BY o.id LIMIT $3\`,
  [req.user.orgId, status ?? null, limit]
);`,
  },
  {
    id: 'diff-idor',
    title: 'IDOR Cross-Customer Data Leak',
    vulnerabilityTag: 'Broken Access Control',
    riskSummary: 'Fetching by ID alone lets users read other accounts.',
    fixSummary: 'Every query checks organizationId ownership on the server.',
    impactMetric: '0 Cross-Account Leaks',
    messyCode: `// BEFORE: Any user can view any ID
app.get('/api/projects/:id', requireLogin, async (req, res) => {
  const project = await db.projects.findUnique({
    where: { id: req.params.id }
  });
  return res.json(project);
});`,
    cleanCode: `// AFTER: Scoped to user's org
app.get('/api/projects/:id', requireLogin, async (req, res) => {
  const project = await db.projects.findFirst({
    where: { id: req.params.id, orgId: req.user.orgId }
  });
  if (!project) return res.status(404).end();
  return res.json({ project });
});`,
  },
];

export const HEALTH_QUIZ_QUESTIONS = [
  {
    id: 'q1',
    prompt: 'How was your app built?',
    options: [
      { label: 'AI tools (Cursor, Lovable, Bolt, AI Studio, v0)', riskPoints: 5 },
      { label: 'Mixed freelancers', riskPoints: 3 },
      { label: 'Clean modular TypeScript / Kotlin', riskPoints: 1 },
    ],
  },
  {
    id: 'q2',
    prompt: 'Where do API keys & admin checks live?',
    options: [
      { label: 'In frontend files or unsure', riskPoints: 5 },
      { label: 'In .env, but admin checks are UI-only', riskPoints: 3 },
      { label: 'Server-side with verified role middleware', riskPoints: 0 },
    ],
  },
  {
    id: 'q3',
    prompt: 'What happens when you change code?',
    options: [
      { label: 'Fixing one bug breaks other screens', riskPoints: 5 },
      { label: 'Huge 800+ line files slow everything down', riskPoints: 3 },
      { label: 'Predictable updates with tests', riskPoints: 0 },
    ],
  },
  {
    id: 'q4',
    prompt: 'How is your database & backup setup?',
    options: [
      { label: 'Auto-generated tables, no backups', riskPoints: 5 },
      { label: 'Works, but queries lag & manual backups', riskPoints: 3 },
      { label: 'Indexed queries & automated backups', riskPoints: 0 },
    ],
  },
  {
    id: 'q5',
    prompt: 'How is it deployed?',
    options: [
      { label: 'Not live / build fails / manual FTP', riskPoints: 5 },
      { label: 'Live, but no CI/CD or monitoring', riskPoints: 2 },
      { label: 'Docker CI/CD with SSL & alerts', riskPoints: 0 },
    ],
  },
];

export const FAQ_ITEMS = [
  {
    question: 'Can you fix apps built with AI Studio, Lovable, Cursor, or Bolt?',
    answer:
      'Yes. We keep the UI you like, untangle the bugs, fix leaked keys and database flaws, and make it production-ready.',
  },
  {
    question: 'Do we own 100% of the code?',
    answer:
      'Yes. Every line goes directly to your Git repo with zero lock-in and NDA available.',
  },
  {
    question: 'Do you support Upwork / Fiverr or direct invoicing?',
    answer:
      'Both. Our team comes from proven Upwork & Fiverr delivery—pay via platform escrow or direct milestone invoice.',
  },
  {
    question: 'Do you publish Android apps to Google Play?',
    answer:
      'Yes. We build signed AAB releases, set up push & offline sync, and handle Play Console compliance.',
  },
  {
    question: 'How fast do you start after I submit an order?',
    answer:
      'You get an instant STN-2026 Order ID immediately, and our lead engineer replies within 12 hours.',
  },
];
