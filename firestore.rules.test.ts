import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';

const rulesPath = path.resolve(process.cwd(), 'firestore.rules');
const blueprintPath = path.resolve(process.cwd(), 'firebase-blueprint.json');
const rules = fs.readFileSync(rulesPath, 'utf8');
const blueprint = JSON.parse(fs.readFileSync(blueprintPath, 'utf8')) as {
  entities: Record<string, { required?: string[]; properties: Record<string, { maxLength?: number; minLength?: number; pattern?: string }> }>;
  firestore: Record<string, unknown>;
};

test('firestore.rules enforces rules_version 2 and default-deny safety net', () => {
  assert.match(rules, /rules_version\s*=\s*'2'/);
  assert.match(rules, /match \/\{document=\*\*\}\s*\{\s*allow read, write: if false;/);
});

test('firestore.rules covers every collection declared in firebase-blueprint.json', () => {
  const paths = Object.keys(blueprint.firestore);
  assert.ok(paths.includes('/orders/{orderId}'));
  assert.ok(paths.includes('/admins/{adminUid}'));
  assert.match(rules, /match \/orders\/\{orderId\}/);
  assert.match(rules, /match \/admins\/\{adminUid\}/);
});

test('firestore.rules validates Eight Pillars gates and avoids get/exists in allow list', () => {
  assert.match(rules, /request\.auth\.token\.email_verified == true/);
  assert.match(rules, /isValidOrder\(incoming\(\)\)/);
  assert.match(rules, /incoming\(\)\.createdAt == request\.time/);
  assert.match(rules, /incoming\(\)\.updatedAt == request\.time/);
  assert.match(rules, /affectedKeys\(\)\.hasOnly/);
  assert.match(rules, /data\.keys\(\)\.hasAll/);
  assert.match(rules, /data\.keys\(\)\.hasOnly/);

  const listMatch = rules.match(/allow list:[^;]+;/);
  assert.ok(listMatch, 'allow list rule must exist on orders');
  assert.doesNotMatch(listMatch[0], /\b(get|exists)\(/);
});

test('firebase-blueprint.json order constraints stay synced with firestore.rules', () => {
  const orderProps = blueprint.entities.Order.properties;
  assert.equal(orderProps.orderId.pattern, '^STN-[0-9]{4}-[0-9]{4}$');
  assert.equal(orderProps.clientName.maxLength, 120);
  assert.equal(orderProps.clientEmail.maxLength, 160);
  assert.equal(orderProps.projectBrief.maxLength, 4000);
  assert.ok(rules.includes(orderProps.orderId.pattern!));
  assert.ok(rules.includes('data.projectBrief.size() <= 4000'));
});
