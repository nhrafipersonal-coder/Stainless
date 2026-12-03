import {
  Check,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  Mail,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  buildMailtoBriefUrl,
  buildWhatsAppBriefUrl,
  formatOrderBriefText,
} from '../services/orderService';
import { ProjectOrderRecord } from '../types';

interface OrderConfirmationModalProps {
  order: ProjectOrderRecord | null;
  onClose: () => void;
  onTrackOrder: (orderId: string) => void;
}

export function OrderConfirmationModal({
  order,
  onClose,
  onTrackOrder,
}: OrderConfirmationModalProps) {
  const [copiedBrief, setCopiedBrief] = useState(false);
  const [copiedId, setCopiedId] = useState(false);

  useEffect(() => {
    if (!order) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [order, onClose]);

  if (!order) return null;

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(formatOrderBriefText(order));
      setCopiedBrief(true);
      window.setTimeout(() => setCopiedBrief(false), 2200);
    } catch {
      setCopiedBrief(false);
    }
  };

  const handleCopyId = async () => {
    try {
      await navigator.clipboard.writeText(order.orderId);
      setCopiedId(true);
      window.setTimeout(() => setCopiedId(false), 2000);
    } catch {
      setCopiedId(false);
    }
  };

  const handleDownloadBrief = () => {
    const text = formatOrderBriefText(order);
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `${order.orderId}-STAINLESS-Brief.txt`;
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    URL.revokeObjectURL(url);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-modal-title"
      className="fixed inset-0 z-[80] flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="gumroad-card max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl p-6 sm:p-7"
      >
        <div className="flex items-start justify-between gap-4 border-b-2 border-[#0B0B0F] pb-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#059669]">
              <CheckCircle2 className="h-4 w-4" />
              <span>
                {order.storageMode === 'firestore'
                  ? 'Saved to Firestore'
                  : 'Order Saved'}
              </span>
            </div>
            <h2
              id="order-modal-title"
              className="mt-1 font-display text-2xl font-extrabold text-[#0B0B0F]"
            >
              Order Brief Confirmed
            </h2>
          </div>

          <button
            type="button"
            aria-label="Close confirmation receipt"
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-xl border-2 border-[#0B0B0F] bg-[#F4F4F0] text-[#0B0B0F] hover:bg-[#FFC900]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Order Reference Box */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-xl border-2 border-[#0B0B0F] bg-[#FFC900] p-4">
          <div>
            <div className="text-xs font-bold text-[#0B0B0F]">Order ID</div>
            <div className="mt-0.5 font-mono text-2xl font-extrabold tracking-tight tabular-nums text-[#0B0B0F]">
              {order.orderId}
            </div>
            <div className="mt-0.5 text-xs font-semibold text-[#0B0B0F]">
              {order.status}
            </div>
          </div>

          <button
            type="button"
            onClick={handleCopyId}
            className="gumroad-btn-white inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-extrabold"
          >
            {copiedId ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#059669]" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>Copy ID</span>
              </>
            )}
          </button>
        </div>

        {/* Key Summary */}
        <div className="mt-5 grid gap-4 border-b-2 border-[#0B0B0F] pb-4 sm:grid-cols-3">
          <div>
            <div className="text-xs font-bold text-[#52525B]">Price Range</div>
            <div className="mt-0.5 font-mono text-base font-extrabold tabular-nums text-[#0B0B0F]">
              ${order.estimate.minUsd.toLocaleString()}–$
              {order.estimate.maxUsd.toLocaleString()}
            </div>
          </div>
          <div>
            <div className="text-xs font-bold text-[#52525B]">Delivery</div>
            <div className="mt-0.5 font-mono text-base font-extrabold tabular-nums text-[#0B0B0F]">
              {order.estimate.minDays}–{order.estimate.maxDays} days
            </div>
          </div>
          <div>
            <div className="text-xs font-bold text-[#52525B]">Email</div>
            <div className="mt-0.5 truncate text-sm font-bold text-[#0B0B0F]">
              {order.clientEmail}
            </div>
          </div>
        </div>

        <div className="mt-4">
          <div className="text-xs font-extrabold text-[#52525B] uppercase">
            Services
          </div>
          <p className="mt-1 text-sm font-bold text-[#0B0B0F]">
            {order.serviceTitles.join(' · ')}
          </p>
          <p className="mt-2 rounded-xl border-2 border-[#0B0B0F] bg-[#F4F4F0] p-3 text-xs font-medium text-[#0B0B0F]">
            {order.projectBrief}
          </p>
        </div>

        {/* Action Row */}
        <div className="mt-5 flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleCopyBrief}
            className="gumroad-btn-white inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-extrabold"
          >
            {copiedBrief ? (
              <>
                <Check className="h-4 w-4 text-[#059669]" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" />
                <span>Copy Brief</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleDownloadBrief}
            className="gumroad-btn-white inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-extrabold"
          >
            <Download className="h-4 w-4" />
            <span>Download .txt</span>
          </button>

          <a
            href={buildMailtoBriefUrl(order)}
            className="gumroad-btn-white inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-extrabold"
          >
            <Mail className="h-4 w-4" />
            <span>Email</span>
          </a>

          <a
            href={buildWhatsAppBriefUrl(order)}
            target="_blank"
            rel="noopener noreferrer"
            className="gumroad-btn-white inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-extrabold"
          >
            <ExternalLink className="h-4 w-4" />
            <span>WhatsApp</span>
          </a>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t-2 border-[#0B0B0F] pt-4">
          <p className="text-xs font-semibold text-[#52525B]">
            Save your ID to track status anytime.
          </p>
          <button
            type="button"
            data-cursor="cta"
            onClick={() => onTrackOrder(order.orderId)}
            className="gumroad-btn-pink rounded-xl px-4 py-2 text-xs font-extrabold whitespace-nowrap shrink-0"
          >
            Track {order.orderId}
          </button>
        </div>
      </div>
    </div>
  );
}
