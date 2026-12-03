import { OrderFormValues, ServiceId, ValidationErrors } from '../types';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const FIELD_LIMITS = {
  ORDER_ID_PATTERN: /^STN-\d{4}-\d{4}$/,
  CLIENT_NAME_MIN: 2,
  CLIENT_NAME_MAX: 120,
  CLIENT_EMAIL_MIN: 5,
  CLIENT_EMAIL_MAX: 160,
  CONTACT_HANDLE_MAX: 120,
  REPO_URL_MAX: 500,
  BRIEF_MIN: 20,
  BRIEF_MAX: 4000,
} as const;

export function normalizeOrderId(raw: string): string {
  return raw.trim().toUpperCase().replace(/[^A-Z0-9-]/g, '');
}

export function isValidOrderIdFormat(orderId: string): boolean {
  return FIELD_LIMITS.ORDER_ID_PATTERN.test(normalizeOrderId(orderId));
}

export function isValidOptionalHttpUrl(rawUrl: string): boolean {
  const trimmed = rawUrl.trim();
  if (!trimmed) return true;
  if (trimmed.length > FIELD_LIMITS.REPO_URL_MAX) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export function validateOrderForm(
  selectedServices: ServiceId[],
  values: OrderFormValues
): ValidationErrors {
  const errors: ValidationErrors = {};

  if (selectedServices.length === 0) {
    errors.selectedServices =
      'Select at least one engineering service to scope your order.';
  }

  const nameTrimmed = values.clientName.trim();
  if (
    nameTrimmed.length < FIELD_LIMITS.CLIENT_NAME_MIN ||
    nameTrimmed.length > FIELD_LIMITS.CLIENT_NAME_MAX
  ) {
    errors.clientName = `Enter your full name or company name (${FIELD_LIMITS.CLIENT_NAME_MIN}–${FIELD_LIMITS.CLIENT_NAME_MAX} chars).`;
  }

  const emailTrimmed = values.clientEmail.trim();
  if (
    !EMAIL_PATTERN.test(emailTrimmed) ||
    emailTrimmed.length < FIELD_LIMITS.CLIENT_EMAIL_MIN ||
    emailTrimmed.length > FIELD_LIMITS.CLIENT_EMAIL_MAX
  ) {
    errors.clientEmail = 'Enter a valid work or personal email address.';
  }

  if (!isValidOptionalHttpUrl(values.repoOrLiveUrl)) {
    errors.repoOrLiveUrl =
      'Enter a valid URL starting with https:// or http:// (max 500 chars).';
  }

  const briefTrimmed = values.projectBrief.trim();
  if (
    briefTrimmed.length < FIELD_LIMITS.BRIEF_MIN ||
    briefTrimmed.length > FIELD_LIMITS.BRIEF_MAX
  ) {
    errors.projectBrief = `Describe your project goals, current blocker, or repo state (${FIELD_LIMITS.BRIEF_MIN}–${FIELD_LIMITS.BRIEF_MAX} chars).`;
  }

  return errors;
}

export function hasValidationErrors(errors: ValidationErrors): boolean {
  return Object.keys(errors).length > 0;
}
