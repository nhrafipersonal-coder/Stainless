import {
  AlertCircle,
  Check,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useFirebase } from '../contexts/FirebaseContext';
import { submitProjectOrder } from '../services/orderService';
import {
  OrderFormValues,
  ProjectOrderRecord,
  ProjectStage,
  ServiceId,
  UrgencyLevel,
  ValidationErrors,
} from '../types';
import {
  calculateOrderEstimate,
  SERVICE_OFFERINGS,
} from '../utils/estimator';
import {
  FIELD_LIMITS,
  hasValidationErrors,
  validateOrderForm,
} from '../utils/validation';

interface OrderBuilderProps {
  preselectedServices?: ServiceId[];
  preselectedStage?: ProjectStage;
  selectionTimestamp?: number;
  onOrderCreated: (order: ProjectOrderRecord) => void;
}

const STAGE_OPTIONS: { id: ProjectStage; label: string; hint: string }[] = [
  { id: 'scratch', label: 'New Build', hint: 'Start from scratch' },
  { id: 'vibe-fix', label: 'Fix AI Code', hint: 'Cursor / Lovable / Bolt' },
  { id: 'scale-existing', label: 'Scale / Secure', hint: 'Audit live app' },
];

const URGENCY_OPTIONS: { id: UrgencyLevel; label: string; note: string }[] = [
  { id: 'standard', label: 'Standard', note: 'Normal pace' },
  { id: 'priority', label: 'Fast-Track', note: '28% faster' },
  { id: 'emergency', label: 'Urgent', note: 'Immediate rescue' },
];

export function OrderBuilder({
  preselectedServices,
  preselectedStage,
  selectionTimestamp,
  onOrderCreated,
}: OrderBuilderProps) {
  const [selectedServices, setSelectedServices] = useState<ServiceId[]>(
    preselectedServices && preselectedServices.length > 0
      ? preselectedServices
      : ['vibe-rescue']
  );
  const [stage, setStage] = useState<ProjectStage>(
    preselectedStage || 'vibe-fix'
  );
  const [urgency, setUrgency] = useState<UrgencyLevel>('standard');
  const [includeMaintenance, setIncludeMaintenance] = useState(false);

  const [formValues, setFormValues] = useState<OrderFormValues>({
    clientName: '',
    clientEmail: '',
    contactHandle: '',
    repoOrLiveUrl: '',
    projectBrief: '',
  });
  const { user, isSigningIn, authError, signIn, signOut } = useFirebase();
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  useEffect(() => {
    if (preselectedServices && preselectedServices.length > 0) {
      setSelectedServices(preselectedServices);
    }
    if (preselectedStage) {
      setStage(preselectedStage);
    }
  }, [preselectedServices, preselectedStage, selectionTimestamp]);

  useEffect(() => {
    if (!user) return;
    setFormValues((prev) => ({
      ...prev,
      clientName: prev.clientName || user.displayName || '',
      clientEmail: prev.clientEmail || user.email || '',
    }));
  }, [user]);

  const estimate = useMemo(
    () =>
      calculateOrderEstimate({
        selectedServices,
        stage,
        urgency,
        includeMaintenance,
      }),
    [selectedServices, stage, urgency, includeMaintenance]
  );

  const toggleService = (id: ServiceId) => {
    setSelectedServices((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
    setErrors((prev) => ({ ...prev, selectedServices: undefined }));
  };

  const handleFieldChange = (field: keyof OrderFormValues, value: string) => {
    setFormValues((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError('');

    const nextErrors = validateOrderForm(selectedServices, formValues);
    if (hasValidationErrors(nextErrors)) {
      setErrors(nextErrors);
      return;
    }

    setSubmitting(true);
    try {
      const record = await submitProjectOrder({
        selectedServices,
        stage,
        urgency,
        includeMaintenance,
        estimate,
        formValues,
      });
      onOrderCreated(record);
    } catch {
      setSubmitError('Could not save your order. Please retry.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="grid gap-8 lg:grid-cols-12"
    >
      {/* Left 7 Columns */}
      <div className="gumroad-card min-w-0 space-y-7 rounded-2xl p-5 sm:p-7 lg:col-span-7">
        {/* 01. Services */}
        <div>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="font-display text-lg font-extrabold text-[#0B0B0F]">
              1. Pick Services
            </h3>
            <span className="text-xs font-bold text-[#23A094]">
              Pick 2+ for 10% off
            </span>
          </div>

          <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
            {SERVICE_OFFERINGS.map((service) => {
              const checked = selectedServices.includes(service.id);
              return (
                <button
                  key={service.id}
                  type="button"
                  role="checkbox"
                  aria-checked={checked}
                  onClick={() => toggleService(service.id)}
                  className={`flex items-start gap-3 rounded-xl border-2 border-[#0B0B0F] p-3 text-left transition-colors ${
                    checked
                      ? 'bg-[#FFC900]'
                      : 'bg-[#F4F4F0] hover:bg-white'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border-2 border-[#0B0B0F] ${
                      checked ? 'bg-[#0B0B0F] text-white' : 'bg-white'
                    }`}
                  >
                    {checked ? <Check className="h-3.5 w-3.5 stroke-[3]" /> : null}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-extrabold text-[#0B0B0F]">
                      {service.shortTitle}
                    </div>
                    <div className="font-mono text-xs font-semibold text-[#3F3F46] tabular-nums">
                      ${service.baseMinUsd.toLocaleString()}–$
                      {service.baseMaxUsd.toLocaleString()} · {service.timeline}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
          {errors.selectedServices ? (
            <p
              role="alert"
              className="mt-2 flex items-center gap-1.5 text-xs font-bold text-[#DC2626]"
            >
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{errors.selectedServices}</span>
            </p>
          ) : null}
        </div>

        {/* 02. Project Stage */}
        <div className="border-t-2 border-[#0B0B0F] pt-5">
          <h3 className="font-display text-lg font-extrabold text-[#0B0B0F]">
            2. Project Stage
          </h3>
          <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
            {STAGE_OPTIONS.map((opt) => {
              const active = stage === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => setStage(opt.id)}
                  className={`rounded-xl border-2 border-[#0B0B0F] p-3 text-left transition-colors ${
                    active ? 'bg-[#90E8FF]' : 'bg-[#F4F4F0] hover:bg-white'
                  }`}
                >
                  <div className="text-sm font-extrabold text-[#0B0B0F]">
                    {opt.label}
                  </div>
                  <div className="mt-0.5 text-xs font-medium text-[#3F3F46]">
                    {opt.hint}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* 03. Speed & Maintenance */}
        <div className="border-t-2 border-[#0B0B0F] pt-5">
          <h3 className="font-display text-lg font-extrabold text-[#0B0B0F]">
            3. Speed &amp; Support
          </h3>
          <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
            {URGENCY_OPTIONS.map((opt) => {
              const active = urgency === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => setUrgency(opt.id)}
                  className={`rounded-xl border-2 border-[#0B0B0F] p-3 text-left transition-colors ${
                    active ? 'bg-[#E2D9FF]' : 'bg-[#F4F4F0] hover:bg-white'
                  }`}
                >
                  <div className="text-sm font-extrabold text-[#0B0B0F]">
                    {opt.label}
                  </div>
                  <div className="mt-0.5 text-xs font-medium text-[#3F3F46]">
                    {opt.note}
                  </div>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            role="switch"
            aria-checked={includeMaintenance}
            onClick={() => setIncludeMaintenance((prev) => !prev)}
            className={`mt-3 flex w-full items-center justify-between gap-4 rounded-xl border-2 border-[#0B0B0F] p-3.5 text-left transition-colors ${
              includeMaintenance ? 'bg-[#D1FAE5]' : 'bg-[#F4F4F0] hover:bg-white'
            }`}
          >
            <div>
              <div className="text-sm font-extrabold text-[#0B0B0F]">
                Monthly Care &amp; 24h Bug-Fix SLA ($450/mo)
              </div>
              <div className="text-xs font-medium text-[#3F3F46]">
                Security patches, daily backups &amp; priority fixes.
              </div>
            </div>
            <span
              className={`rounded-lg border-2 border-[#0B0B0F] px-2.5 py-1 text-xs font-extrabold whitespace-nowrap shrink-0 ${
                includeMaintenance
                  ? 'bg-[#23A094] text-white'
                  : 'bg-white text-[#0B0B0F]'
              }`}
            >
              {includeMaintenance ? 'Added' : 'Add'}
            </span>
          </button>
        </div>

        {/* 04. Contact */}
        <div className="border-t-2 border-[#0B0B0F] pt-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-display text-lg font-extrabold text-[#0B0B0F]">
              4. Your Details
            </h3>
            {user ? (
              <div className="flex items-center gap-2 rounded-lg border-2 border-[#0B0B0F] bg-[#D1FAE5] px-2.5 py-1 text-xs font-extrabold text-[#0B0B0F]">
                <span>Firestore Sync: {user.email}</span>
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
                className="rounded-lg border-2 border-[#0B0B0F] bg-[#90E8FF] px-3 py-1 text-xs font-extrabold text-[#0B0B0F] transition-colors hover:bg-[#FFC900]"
              >
                {isSigningIn ? 'Signing in...' : 'Sign in with Google (Cloud Sync)'}
              </button>
            )}
          </div>
          {authError ? (
            <p className="mt-2 text-xs font-bold text-[#DC2626]">{authError}</p>
          ) : null}

          <div className="mt-3 grid gap-3.5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="order-client-name"
                className="block text-xs font-bold text-[#0B0B0F]"
              >
                Name *
              </label>
              <input
                id="order-client-name"
                type="text"
                maxLength={FIELD_LIMITS.CLIENT_NAME_MAX}
                value={formValues.clientName}
                onChange={(e) => handleFieldChange('clientName', e.target.value)}
                placeholder="Elena Vance"
                className="mt-1 w-full rounded-xl border-2 border-[#0B0B0F] bg-[#F4F4F0] px-3.5 py-2.5 text-sm font-medium text-[#0B0B0F] placeholder:text-[#71717A] focus:bg-white focus:outline-none"
              />
              {errors.clientName ? (
                <p role="alert" className="mt-1 text-xs font-bold text-[#DC2626]">
                  {errors.clientName}
                </p>
              ) : null}
            </div>

            <div>
              <label
                htmlFor="order-client-email"
                className="block text-xs font-bold text-[#0B0B0F]"
              >
                Email *
              </label>
              <input
                id="order-client-email"
                type="email"
                maxLength={FIELD_LIMITS.CLIENT_EMAIL_MAX}
                value={formValues.clientEmail}
                onChange={(e) =>
                  handleFieldChange('clientEmail', e.target.value)
                }
                placeholder="elena@company.com"
                className="mt-1 w-full rounded-xl border-2 border-[#0B0B0F] bg-[#F4F4F0] px-3.5 py-2.5 text-sm font-medium text-[#0B0B0F] placeholder:text-[#71717A] focus:bg-white focus:outline-none"
              />
              {errors.clientEmail ? (
                <p role="alert" className="mt-1 text-xs font-bold text-[#DC2626]">
                  {errors.clientEmail}
                </p>
              ) : null}
            </div>

            <div>
              <label
                htmlFor="order-contact-handle"
                className="block text-xs font-bold text-[#0B0B0F]"
              >
                WhatsApp / Telegram
              </label>
              <input
                id="order-contact-handle"
                type="text"
                maxLength={FIELD_LIMITS.CONTACT_HANDLE_MAX}
                value={formValues.contactHandle}
                onChange={(e) =>
                  handleFieldChange('contactHandle', e.target.value)
                }
                placeholder="+1 415 555 0192"
                className="mt-1 w-full rounded-xl border-2 border-[#0B0B0F] bg-[#F4F4F0] px-3.5 py-2.5 text-sm font-medium text-[#0B0B0F] placeholder:text-[#71717A] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="order-repo-url"
                className="block text-xs font-bold text-[#0B0B0F]"
              >
                GitHub / Live URL
              </label>
              <input
                id="order-repo-url"
                type="url"
                maxLength={FIELD_LIMITS.REPO_URL_MAX}
                value={formValues.repoOrLiveUrl}
                onChange={(e) =>
                  handleFieldChange('repoOrLiveUrl', e.target.value)
                }
                placeholder="https://github.com/org/repo"
                className="mt-1 w-full rounded-xl border-2 border-[#0B0B0F] bg-[#F4F4F0] px-3.5 py-2.5 text-sm font-medium text-[#0B0B0F] placeholder:text-[#71717A] focus:bg-white focus:outline-none"
              />
              {errors.repoOrLiveUrl ? (
                <p role="alert" className="mt-1 text-xs font-bold text-[#DC2626]">
                  {errors.repoOrLiveUrl}
                </p>
              ) : null}
            </div>
          </div>

          <div className="mt-3.5">
            <label
              htmlFor="order-project-brief"
              className="block text-xs font-bold text-[#0B0B0F]"
            >
              Project Brief *
            </label>
            <textarea
              id="order-project-brief"
              rows={3}
              maxLength={FIELD_LIMITS.BRIEF_MAX}
              value={formValues.projectBrief}
              onChange={(e) =>
                handleFieldChange('projectBrief', e.target.value)
              }
              placeholder="What do you need fixed or built?"
              className="mt-1 w-full rounded-xl border-2 border-[#0B0B0F] bg-[#F4F4F0] px-3.5 py-2.5 text-sm font-medium text-[#0B0B0F] placeholder:text-[#71717A] focus:bg-white focus:outline-none"
            />
            {errors.projectBrief ? (
              <p role="alert" className="mt-1 text-xs font-bold text-[#DC2626]">
                {errors.projectBrief}
              </p>
            ) : null}
          </div>
        </div>
      </div>

      {/* Right 5 Columns: Live Quote Card */}
      <aside className="min-w-0 lg:col-span-5">
        <div className="gumroad-card sticky top-24 rounded-2xl bg-[#FFFDF5] p-6">
          <div className="flex items-center justify-between border-b-2 border-[#0B0B0F] pb-3.5">
            <div>
              <p className="text-xs font-extrabold tracking-wider text-[#23A094] uppercase">
                Live Quote
              </p>
              <h3 className="font-display text-xl font-extrabold text-[#0B0B0F]">
                Your Order Summary
              </h3>
            </div>
            <ShieldCheck className="h-6 w-6 text-[#0B0B0F]" />
          </div>

          <div className="mt-4 grid grid-cols-2 gap-4 rounded-xl border-2 border-[#0B0B0F] bg-[#FFC900] p-4">
            <div>
              <div className="text-xs font-bold text-[#0B0B0F]">Price Range</div>
              <div className="mt-0.5 font-mono text-xl font-extrabold tabular-nums text-[#0B0B0F]">
                {estimate.minUsd > 0
                  ? `$${estimate.minUsd.toLocaleString()}–$${estimate.maxUsd.toLocaleString()}`
                  : '$0'}
              </div>
            </div>
            <div>
              <div className="text-xs font-bold text-[#0B0B0F]">Delivery</div>
              <div className="mt-0.5 font-mono text-xl font-extrabold tabular-nums text-[#0B0B0F]">
                {estimate.minDays > 0
                  ? `${estimate.minDays}–${estimate.maxDays} days`
                  : '—'}
              </div>
            </div>
          </div>

          {estimate.bundleDiscountApplied ? (
            <div className="mt-3 flex items-center gap-2 rounded-xl border-2 border-[#0B0B0F] bg-[#D1FAE5] px-3 py-2 text-xs font-extrabold text-[#0B0B0F]">
              <Sparkles className="h-4 w-4 shrink-0" />
              <span>10% multi-service discount applied</span>
            </div>
          ) : null}

          {estimate.monthlyRetainerUsd > 0 ? (
            <div className="mt-3 flex items-center justify-between text-xs font-bold text-[#0B0B0F]">
              <span>Monthly Care SLA</span>
              <span className="font-mono tabular-nums">
                ${estimate.monthlyRetainerUsd}/mo
              </span>
            </div>
          ) : null}

          <div className="mt-5">
            <div className="text-xs font-extrabold tracking-wider text-[#52525B] uppercase">
              Included
            </div>
            {estimate.includedDeliverables.length > 0 ? (
              <ul className="mt-2.5 space-y-2">
                {estimate.includedDeliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-xs font-semibold text-[#0B0B0F]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#059669]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-2 text-xs font-medium text-[#52525B]">
                Select a service on the left.
              </p>
            )}
          </div>

          {submitError ? (
            <p
              role="alert"
              className="mt-4 rounded-xl border-2 border-[#0B0B0F] bg-[#FFE4E6] p-3 text-xs font-bold text-[#DC2626]"
            >
              {submitError}
            </p>
          ) : null}

          <button
            type="submit"
            data-cursor="cta"
            disabled={submitting}
            className="gumroad-btn-pink mt-6 w-full rounded-xl px-5 py-3.5 text-sm font-extrabold tracking-tight disabled:opacity-60"
          >
            {submitting
              ? 'Creating Order ID...'
              : 'Confirm & Submit Order'}
          </button>

          <p className="mt-2.5 text-center text-[11px] font-semibold text-[#52525B]">
            Instant STN-2026 ID · NDA &amp; Upwork/Fiverr supported
          </p>
        </div>
      </aside>
    </form>
  );
}
