import test from 'node:test';
import assert from 'node:assert/strict';
import {
  hasValidationErrors,
  isValidOptionalHttpUrl,
  isValidOrderIdFormat,
  normalizeOrderId,
  validateOrderForm,
} from './validation';

test('normalizeOrderId and isValidOrderIdFormat handle user input cleanly', () => {
  assert.equal(normalizeOrderId('  stn-2026-8492 '), 'STN-2026-8492');
  assert.equal(isValidOrderIdFormat('stn-2026-8492'), true);
  assert.equal(isValidOrderIdFormat('STN-26-84'), false);
});

test('isValidOptionalHttpUrl accepts empty or http/https and rejects javascript/invalid URLs', () => {
  assert.equal(isValidOptionalHttpUrl(''), true);
  assert.equal(isValidOptionalHttpUrl('https://github.com/org/repo'), true);
  assert.equal(isValidOptionalHttpUrl('javascript:alert(1)'), false);
  assert.equal(isValidOptionalHttpUrl('not-a-url'), false);
});

test('validateOrderForm catches missing fields and passes valid payloads', () => {
  const invalid = validateOrderForm([], {
    clientName: 'A',
    clientEmail: 'bad-email',
    contactHandle: '',
    repoOrLiveUrl: 'ftp://bad.example.com',
    projectBrief: 'Too short',
  });

  assert.equal(hasValidationErrors(invalid), true);
  assert.ok(invalid.selectedServices);
  assert.ok(invalid.clientName);
  assert.ok(invalid.clientEmail);
  assert.ok(invalid.repoOrLiveUrl);
  assert.ok(invalid.projectBrief);

  const valid = validateOrderForm(['vibe-rescue', 'database-security'], {
    clientName: 'Elena Vance',
    clientEmail: 'elena@northstar.io',
    contactHandle: '@elenavance',
    repoOrLiveUrl: 'https://github.com/northstar/portal',
    projectBrief:
      'Need reverse engineering on our AI-generated React + Supabase portal before launch.',
  });

  assert.equal(hasValidationErrors(valid), false);
});
