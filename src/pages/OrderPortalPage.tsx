import { AlertCircle, CheckCircle2, Search } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { OrderBuilder } from '../components/OrderBuilder';
import { useFirebase } from '../contexts/FirebaseContext';
import {
  listLocalOrders,
  lookupOrderById,
  updateOrderStatusInFirestore,
} from '../services/orderService';
import { ProjectOrderRecord, ProjectStage, ServiceId } from '../types';
import { isValidOrderIdFormat, normalizeOrderId } from '../utils/validation';

interface OrderPortalPageProps {
  preselectedServices?: ServiceId[];
  preselectedStage?: ProjectStage;
  selectionTimestamp?: number;
  initialLookupId?: string;
  onOrderCreated: (order: ProjectOrderRecord) => void;
}

const ORDER_STATUSES: ProjectOrderRecord['status'][] = [
  'Received — Pending Engineering Review',
  'Architecture Audit Scheduled',
  'In Active Engineering',
  'QA & Security Hardening',
  'Delivered — Spotless Production',
];

export function OrderPortalPage({
  preselectedServices,
  preselectedStage,
  selectionTimestamp,
  initialLookupId,
  onOrderCreated,
}: OrderPortalPageProps) {
  const {
    user,
    isAdmin,
    cloudOrders,
    isSigningIn,
    authError,
    firestoreError,
    signIn,
    signOut,
  } = useFirebase();
  const [lookupInput, setLookupInput] = useState(initialLookupId || '');
  const [lookupResult, setLookupResult] = useState<ProjectOrderRecord | null>(
    null
  );
  const [lookupError, setLookupError] = useState('');
  const [searching, setSearching] = useState(false);
  const [updatingStatus, setUpdatingStatus] = useState(false);
  const [localOrders, setLocalOrders] = useState<ProjectOrderRecord[]>([]);

  useEffect(() => {
    setLocalOrders(listLocalOrders());
  }, []);

  useEffect(() => {
    if (!user && lookupResult?.storageMode === 'firestore') {
      setLookupResult(null);
      setLookupInput('');
    }
  }, [user, lookupResult]);

  const recentOrders = useMemo(() => {
    const merged = new Map<string, ProjectOrderRecord>();
    for (const o of cloudOrders) merged.set(o.orderId, o);
    for (const o of localOrders) {
      if (!merged.has(o.orderId)) merged.set(o.orderId, o);
    }
    return Array.from(merged.values()).slice(0, 6);
  }, [cloudOrders, localOrders]);

  useEffect(() => {
    if (!initialLookupId) return;
    setLookupInput(initialLookupId);
    void runLookup(initialLookupId);
  }, [initialLookupId]);

  const runLookup = async (rawId: string) => {
    const normalized = normalizeOrderId(rawId);
    setLookupError('');
    setLookupResult(null);

    if (!normalized) {
      setLookupError('Enter an Order ID like STN-2026-4108.');
      return;
    }

    if (!isValidOrderIdFormat(normalized)) {
      setLookupError('Format must be STN-YYYY-XXXX (e.g. STN-2026-4108).');
      return;
    }

    setSearching(true);
    try {
      const found = await lookupOrderById(normalized);
      if (!found) {
        setLookupError(`No order found for ${normalized}.`);
      } else {
        setLookupResult(found);
      }
    } catch {
      setLookupError('Access denied or unable to load this order from Firestore.');
    } finally {
      setSearching(false);
    }
  };

  const handleLookupSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void runLookup(lookupInput);
  };

  const handleStatusChange = async (nextStatus: ProjectOrderRecord['status']) => {
    if (!lookupResult || lookupResult.storageMode !== 'firestore' || !isAdmin) {
      return;
    }
    setUpdatingStatus(true);
    setLookupError('');
    try {
      await updateOrderStatusInFirestore(lookupResult.orderId, nextStatus);
      setLookupResult((prev) =>
        prev ? { ...prev, status: nextStatus } : null
      );
    } catch {
      setLookupError('Failed to update order status in Firestore.');
    } finally {
      setUpdatingStatus(false);
    }
  };

  const handleOrderSuccess = (record: ProjectOrderRecord) => {
    setLocalOrders(listLocalOrders());
    setLookupInput(record.orderId);
    setLookupResult(record);
    setLookupError('');
    onOrderCreated(record);
  };

  return (
    <div className="mx-auto max-w-[1200px] space-y-14 px-4 pt-10 pb-24 sm:px-6">
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="max-w-2xl">
          <p className="inline-block border-2 border-[#0B0B0F] bg-[#FF90E8] px-3 py-1 text-xs font-extrabold tracking-wider text-[#0B0B0F] uppercase">
            Order Portal
          </p>
          <h1 className="mt-4 font-display text-[clamp(2rem,4vw,3.3rem)] font-extrabold leading-[1.08] tracking-tight text-balance text-[#0B0B0F]">
            Start a New Order or Track Your ID.
          </h1>
        </div>

        <div className="shrink-0">
          {user ? (
            <div className="inline-flex flex-wrap items-center gap-2 rounded-xl border-2 border-[#0B0B0F] bg-[#D1FAE5] px-3.5 py-2 text-xs font-extrabold text-[#0B0B0F] shadow-[3px_3px_0px_#0B0B0F]">
              <span>
                {isAdmin ? 'Admin' : 'Verified'}: {user.email}
              </span>
              <button
                type="button"
                onClick={() => void signOut()}
                className="underline hover:text-[#DC2626]"
              >
                Sign out
              </button>
            </div>
          ) : (
            <button
              type="button"
              disabled={isSigningIn}
              onClick={() => void signIn()}
              className="gumroad-btn-white rounded-xl px-4 py-2.5 text-xs font-extrabold whitespace-nowrap shrink-0"
            >
              {isSigningIn ? 'Signing in...' : 'Sign in with Google'}
            </button>
          )}
        </div>
      </section>

      {authError || firestoreError ? (
        <div
          role="alert"
          className="rounded-xl border-2 border-[#0B0B0F] bg-[#FFE4E6] px-4 py-3 text-xs font-extrabold text-[#991B1B]"
        >
          {authError || firestoreError}
        </div>
      ) : null}

      {/* Order Tracker Lookup Panel */}
      <section className="gumroad-card rounded-2xl p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-start">
          <div className="max-w-md">
            <h2 className="font-display text-xl font-extrabold text-[#0B0B0F]">
              Track Existing Order
            </h2>
            <p className="mt-1 text-sm font-medium text-[#3F3F46]">
              Enter your{' '}
              <span className="font-mono font-bold text-[#0B0B0F]">
                STN-2026
              </span>{' '}
              ID to check status and brief.
            </p>

            {recentOrders.length > 0 ? (
              <div className="mt-4">
                <div className="text-[11px] font-extrabold text-[#3F3F46]">
                  Quick load:
                </div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {recentOrders.map((item) => (
                    <button
                      key={item.orderId}
                      type="button"
                      onClick={() => {
                        setLookupInput(item.orderId);
                        void runLookup(item.orderId);
                      }}
                      className={`rounded-lg border-2 border-[#0B0B0F] px-2.5 py-1 font-mono text-xs font-extrabold text-[#0B0B0F] hover:bg-[#90E8FF] ${
                        item.storageMode === 'firestore'
                          ? 'bg-[#D1FAE5]'
                          : 'bg-[#FFC900]'
                      }`}
                    >
                      {item.orderId}
                    </button>
                  ))}
                </div>
              </div>
            ) : null}
          </div>

          <div className="min-w-0 flex-1">
            <form
              onSubmit={handleLookupSubmit}
              className="flex flex-col gap-3 sm:flex-row"
            >
              <label htmlFor="order-tracker-input" className="sr-only">
                Order Reference ID
              </label>
              <input
                id="order-tracker-input"
                type="text"
                value={lookupInput}
                onChange={(e) => setLookupInput(e.target.value)}
                placeholder="STN-2026-4108"
                className="min-w-0 flex-1 rounded-xl border-2 border-[#0B0B0F] bg-white px-4 py-3 font-mono text-sm font-bold text-[#0B0B0F] placeholder:text-[#71717A] focus:bg-[#FFFBEB] focus:outline-none"
              />
              <button
                type="submit"
                disabled={searching}
                className="gumroad-btn-dark inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-extrabold whitespace-nowrap shrink-0"
              >
                <Search className="h-4 w-4" />
                <span>{searching ? 'Checking...' : 'Track Order'}</span>
              </button>
            </form>

            {lookupError ? (
              <p
                role="alert"
                className="mt-3 flex items-center gap-2 text-xs font-extrabold text-[#991B1B]"
              >
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{lookupError}</span>
              </p>
            ) : null}

            {lookupResult ? (
              <div className="mt-5 rounded-xl border-2 border-[#0B0B0F] bg-[#D1FAE5] p-5">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-[#0B0B0F] pb-3">
                  <div>
                    <div className="font-mono text-lg font-extrabold text-[#0B0B0F]">
                      {lookupResult.orderId}
                    </div>
                    <div className="text-xs font-bold text-[#3F3F46]">
                      {lookupResult.clientName} · {lookupResult.clientEmail}
                    </div>
                  </div>
                  <div className="inline-flex items-center gap-1.5 rounded-lg border border-[#0B0B0F] bg-white px-2.5 py-1 text-xs font-extrabold text-[#065F46]">
                    <CheckCircle2 className="h-4 w-4 text-[#059669]" />
                    <span>{lookupResult.status}</span>
                  </div>
                </div>

                <div className="mt-3 grid gap-3 text-xs font-bold text-[#0B0B0F] sm:grid-cols-3">
                  <div>
                    <span className="text-[#3F3F46]">Scope:</span>{' '}
                    {lookupResult.serviceTitles.join(', ')}
                  </div>
                  <div className="font-mono tabular-nums">
                    <span className="font-sans text-[#3F3F46]">Quote:</span> $
                    {lookupResult.estimate.minUsd?.toLocaleString()}–$
                    {lookupResult.estimate.maxUsd?.toLocaleString()}
                  </div>
                  <div className="font-mono tabular-nums">
                    <span className="font-sans text-[#3F3F46]">Window:</span>{' '}
                    {lookupResult.estimate.minDays}–
                    {lookupResult.estimate.maxDays} days
                  </div>
                </div>

                <p className="mt-3 text-xs font-medium text-[#0B0B0F]/80">
                  {lookupResult.projectBrief}
                </p>

                {isAdmin && lookupResult.storageMode === 'firestore' ? (
                  <div className="mt-4 flex flex-wrap items-center gap-2 border-t-2 border-[#0B0B0F]/20 pt-3">
                    <label
                      htmlFor="admin-status-select"
                      className="text-xs font-extrabold text-[#0B0B0F]"
                    >
                      Admin Status:
                    </label>
                    <select
                      id="admin-status-select"
                      disabled={updatingStatus}
                      value={lookupResult.status}
                      onChange={(e) =>
                        void handleStatusChange(
                          e.target.value as ProjectOrderRecord['status']
                        )
                      }
                      className="rounded-lg border-2 border-[#0B0B0F] bg-white px-2.5 py-1 text-xs font-bold text-[#0B0B0F]"
                    >
                      {ORDER_STATUSES.map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>
                  </div>
                ) : null}
              </div>
            ) : null}
          </div>
        </div>
      </section>

      {/* Full Order Intake Builder */}
      <section>
        <h2 className="mb-5 font-display text-2xl font-extrabold text-[#0B0B0F]">
          Place New Project Order
        </h2>
        <OrderBuilder
          preselectedServices={preselectedServices}
          preselectedStage={preselectedStage}
          selectionTimestamp={selectionTimestamp}
          onOrderCreated={handleOrderSuccess}
        />
      </section>
    </div>
  );
}
