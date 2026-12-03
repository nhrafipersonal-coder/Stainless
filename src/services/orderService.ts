import { doc, getDoc, serverTimestamp, setDoc, updateDoc } from 'firebase/firestore';
import { mapDocToOrderRecord } from '../contexts/FirebaseContext';
import {
  auth,
  db,
  firebaseConfig,
  handleFirestoreError,
  OperationType,
} from '../firebase';
import {
  OrderEstimateResult,
  OrderFormValues,
  ProjectOrderRecord,
  ProjectStage,
  ServiceId,
  UrgencyLevel,
} from '../types';
import { SERVICE_OFFERINGS } from '../utils/estimator';
import { FIELD_LIMITS, normalizeOrderId } from '../utils/validation';

const STORAGE_KEY = 'stainless_orders_v1';

const SEED_ORDERS: ProjectOrderRecord[] = [
  {
    orderId: 'STN-2026-4108',
    createdAt: '2026-11-28T14:20:00.000Z',
    status: 'In Active Engineering',
    storageMode: 'local-sandbox',
    selectedServices: ['vibe-rescue', 'database-security'],
    serviceTitles: [
      'Vibe-Coding Cleanup & Reverse Engineering',
      'Database Architecture & Cybersecurity Audits',
    ],
    stage: 'vibe-fix',
    urgency: 'priority',
    includeMaintenance: true,
    estimate: {
      minUsd: 1350,
      maxUsd: 3750,
      minDays: 4,
      maxDays: 11,
      includedDeliverables: [
        'Clean modular source code ownership (Git handover)',
        'OWASP security verification & secret hygiene check',
        'Indexed DB schema & parameterized query layer',
        'Reverse-engineered architecture map & regression fixes',
        'Monthly uptime monitoring, daily backups & priority patching',
      ],
      bundleDiscountApplied: true,
      monthlyRetainerUsd: 450,
    },
    clientName: 'Marcus Vance (Demo Reference)',
    clientEmail: 'marcus@kestrelops.example',
    contactHandle: '@marcusvance',
    repoOrLiveUrl: 'https://github.com/kestrel-ops/billing-portal',
    projectBrief:
      'Cursor-generated Next.js billing dashboard with leaked Stripe secret references and N+1 PostgreSQL queries causing 4s load times.',
  },
  {
    orderId: 'STN-2026-7315',
    createdAt: '2026-12-01T09:05:00.000Z',
    status: 'QA & Security Hardening',
    storageMode: 'local-sandbox',
    selectedServices: ['android-app', 'cloud-devops'],
    serviceTitles: [
      'Production Android App Development',
      'Cloud, Server Setup & DevOps Pipelines',
    ],
    stage: 'scratch',
    urgency: 'standard',
    includeMaintenance: false,
    estimate: {
      minUsd: 2400,
      maxUsd: 6200,
      minDays: 15,
      maxDays: 42,
      includedDeliverables: [
        'Clean modular source code ownership (Git handover)',
        'OWASP security verification & secret hygiene check',
        'Dockerized CI/CD deployment & SSL hardening',
        'Signed Play Store AAB build & offline sync verification',
      ],
      bundleDiscountApplied: true,
      monthlyRetainerUsd: 0,
    },
    clientName: 'Nadia Karim (Demo Reference)',
    clientEmail: 'nadia@couriergrid.example',
    contactHandle: '+44 7700 900412',
    repoOrLiveUrl: '',
    projectBrief:
      'Courier dispatch Android application with offline Room sync, FCM push notifications, and Dockerized Node.js API.',
  },
];

export function isFirestoreConfigured(): boolean {
  return Boolean(
    firebaseConfig?.projectId &&
      firebaseConfig.projectId !== 'remixed-project-id' &&
      firebaseConfig?.apiKey &&
      firebaseConfig?.firestoreDatabaseId
  );
}

export function generateOrderReferenceId(year = new Date().getFullYear()): string {
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  return `STN-${year}-${randomDigits}`;
}

function readLocalOrders(): ProjectOrderRecord[] {
  if (typeof window === 'undefined' || !window.localStorage) {
    return [...SEED_ORDERS];
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED_ORDERS));
      return [...SEED_ORDERS];
    }
    const parsed = JSON.parse(raw) as ProjectOrderRecord[];
    return Array.isArray(parsed)
      ? parsed.filter((o) => o.storageMode !== 'firestore')
      : [...SEED_ORDERS];
  } catch {
    return [...SEED_ORDERS];
  }
}

function writeLocalOrders(orders: ProjectOrderRecord[]): void {
  if (typeof window === 'undefined' || !window.localStorage) return;
  try {
    const sandboxOnly = orders.filter((o) => o.storageMode !== 'firestore');
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(sandboxOnly));
  } catch {
    // Ignore quota errors in restricted sandboxes
  }
}

function sanitizeEstimateForFirestore(
  estimate: OrderEstimateResult
): OrderEstimateResult {
  return {
    minUsd: Math.max(0, Math.round(estimate.minUsd)),
    maxUsd: Math.max(Math.round(estimate.minUsd), Math.round(estimate.maxUsd)),
    minDays: Math.max(0, Math.round(estimate.minDays)),
    maxDays: Math.max(
      Math.round(estimate.minDays),
      Math.round(estimate.maxDays)
    ),
    includedDeliverables: estimate.includedDeliverables
      .slice(0, 20)
      .map((item) => item.slice(0, 240)),
    bundleDiscountApplied: Boolean(estimate.bundleDiscountApplied),
    monthlyRetainerUsd: Math.max(0, Math.round(estimate.monthlyRetainerUsd)),
  };
}

async function persistOrderToFirestore(
  order: ProjectOrderRecord
): Promise<boolean> {
  const currentUser = auth.currentUser;
  if (!isFirestoreConfigured() || !currentUser || !currentUser.emailVerified) {
    return false;
  }

  const docPath = `orders/${order.orderId}`;
  const payload: Record<string, unknown> = {
    orderId: order.orderId,
    ownerUid: currentUser.uid,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
    status: 'Received — Pending Engineering Review',
    selectedServices: order.selectedServices.slice(0, 6),
    serviceTitles: order.serviceTitles.slice(0, 6).map((t) => t.slice(0, 160)),
    stage: order.stage,
    urgency: order.urgency,
    includeMaintenance: Boolean(order.includeMaintenance),
    estimate: sanitizeEstimateForFirestore(order.estimate),
    clientName: order.clientName.slice(0, FIELD_LIMITS.CLIENT_NAME_MAX),
    clientEmail: order.clientEmail.slice(0, FIELD_LIMITS.CLIENT_EMAIL_MAX),
    projectBrief: order.projectBrief.slice(0, FIELD_LIMITS.BRIEF_MAX),
  };

  if (order.contactHandle.trim()) {
    payload.contactHandle = order.contactHandle
      .trim()
      .slice(0, FIELD_LIMITS.CONTACT_HANDLE_MAX);
  }
  if (order.repoOrLiveUrl.trim()) {
    payload.repoOrLiveUrl = order.repoOrLiveUrl
      .trim()
      .slice(0, FIELD_LIMITS.REPO_URL_MAX);
  }

  try {
    await setDoc(doc(db, 'orders', order.orderId), payload);
    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, docPath);
  }
}

async function fetchOrderFromFirestore(
  orderId: string
): Promise<ProjectOrderRecord | null> {
  const currentUser = auth.currentUser;
  if (!isFirestoreConfigured() || !currentUser || !currentUser.emailVerified) {
    return null;
  }

  const docPath = `orders/${orderId}`;
  try {
    const snapshot = await getDoc(doc(db, 'orders', orderId));
    if (!snapshot.exists()) {
      return null;
    }
    return mapDocToOrderRecord(
      snapshot.id,
      snapshot.data() as Record<string, unknown>
    );
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, docPath);
  }
}

export async function updateOrderStatusInFirestore(
  orderId: string,
  status: ProjectOrderRecord['status']
): Promise<void> {
  const currentUser = auth.currentUser;
  if (!isFirestoreConfigured() || !currentUser || !currentUser.emailVerified) {
    throw new Error('Verified sign-in is required to update order status.');
  }

  const normalized = normalizeOrderId(orderId);
  const docPath = `orders/${normalized}`;
  try {
    await updateDoc(doc(db, 'orders', normalized), {
      status,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, docPath);
  }
}

export interface SubmitOrderInput {
  selectedServices: ServiceId[];
  stage: ProjectStage;
  urgency: UrgencyLevel;
  includeMaintenance: boolean;
  estimate: OrderEstimateResult;
  formValues: OrderFormValues;
}

export async function submitProjectOrder(
  input: SubmitOrderInput
): Promise<ProjectOrderRecord> {
  const orderId = generateOrderReferenceId();
  const serviceTitles = input.selectedServices.map(
    (id) => SERVICE_OFFERINGS.find((s) => s.id === id)?.shortTitle ?? id
  );

  const draft: ProjectOrderRecord = {
    orderId,
    createdAt: new Date().toISOString(),
    status: 'Received — Pending Engineering Review',
    storageMode: 'local-sandbox',
    selectedServices: [...input.selectedServices],
    serviceTitles,
    stage: input.stage,
    urgency: input.urgency,
    includeMaintenance: input.includeMaintenance,
    estimate: input.estimate,
    clientName: input.formValues.clientName
      .trim()
      .slice(0, FIELD_LIMITS.CLIENT_NAME_MAX),
    clientEmail: input.formValues.clientEmail
      .trim()
      .slice(0, FIELD_LIMITS.CLIENT_EMAIL_MAX),
    contactHandle: input.formValues.contactHandle
      .trim()
      .slice(0, FIELD_LIMITS.CONTACT_HANDLE_MAX),
    repoOrLiveUrl: input.formValues.repoOrLiveUrl
      .trim()
      .slice(0, FIELD_LIMITS.REPO_URL_MAX),
    projectBrief: input.formValues.projectBrief
      .trim()
      .slice(0, FIELD_LIMITS.BRIEF_MAX),
  };

  const persistedRemote = await persistOrderToFirestore(draft);
  const finalRecord: ProjectOrderRecord = {
    ...draft,
    storageMode: persistedRemote ? 'firestore' : 'local-sandbox',
  };

  if (!persistedRemote) {
    const existing = readLocalOrders();
    writeLocalOrders([finalRecord, ...existing]);
  }
  return finalRecord;
}

export async function lookupOrderById(
  rawId: string
): Promise<ProjectOrderRecord | null> {
  const normalized = normalizeOrderId(rawId);
  if (!normalized) return null;

  const remoteMatch = await fetchOrderFromFirestore(normalized);
  if (remoteMatch) return remoteMatch;

  const localOrders = readLocalOrders();
  const localMatch = localOrders.find(
    (item) => normalizeOrderId(item.orderId) === normalized
  );
  return localMatch || null;
}

export function listLocalOrders(): ProjectOrderRecord[] {
  return readLocalOrders();
}

export function formatOrderBriefText(order: ProjectOrderRecord): string {
  const lines = [
    `STAINLESS ENGINEERING STUDIO — PROJECT ORDER BRIEF`,
    `====================================================`,
    `Order Reference : ${order.orderId}`,
    `Submitted At    : ${new Date(order.createdAt).toLocaleString('en-US', {
      dateStyle: 'medium',
      timeStyle: 'short',
    })}`,
    `Status          : ${order.status}`,
    ``,
    `CLIENT DETAILS`,
    `Name / Company  : ${order.clientName}`,
    `Email           : ${order.clientEmail}`,
    `WhatsApp / TG   : ${order.contactHandle || 'Not provided'}`,
    `Repo / Live URL : ${order.repoOrLiveUrl || 'Not provided'}`,
    ``,
    `ENGINEERING SCOPE`,
    `Services        : ${order.serviceTitles.join(', ')}`,
    `Project Stage   : ${order.stage}`,
    `Delivery Speed  : ${order.urgency}`,
    `Maintenance SLA : ${order.includeMaintenance ? 'Included ($450/mo)' : 'Not selected'}`,
    `Est. Investment : $${order.estimate.minUsd.toLocaleString()} – $${order.estimate.maxUsd.toLocaleString()} USD`,
    `Est. Window     : ${order.estimate.minDays}–${order.estimate.maxDays} business days`,
    ``,
    `INCLUDED DELIVERABLES`,
    ...order.estimate.includedDeliverables.map((d) => `- ${d}`),
    ``,
    `PROJECT BRIEF`,
    order.projectBrief,
  ];
  return lines.join('\n');
}

export function buildMailtoBriefUrl(order: ProjectOrderRecord): string {
  const subject = encodeURIComponent(
    `[STAINLESS Order ${order.orderId}] ${order.serviceTitles[0] || 'Engineering Inquiry'}`
  );
  const body = encodeURIComponent(formatOrderBriefText(order));
  return `mailto:engineering@stainless.studio?subject=${subject}&body=${body}`;
}

export function buildWhatsAppBriefUrl(order: ProjectOrderRecord): string {
  const summary = `Hello STAINLESS Studio, I just submitted Order ${order.orderId} (${order.serviceTitles.join(
    ', '
  )}). Est. scope: $${order.estimate.minUsd.toLocaleString()}-$${order.estimate.maxUsd.toLocaleString()}. Brief: ${order.projectBrief.slice(
    0,
    220
  )}`;
  return `https://wa.me/?text=${encodeURIComponent(summary)}`;
}
