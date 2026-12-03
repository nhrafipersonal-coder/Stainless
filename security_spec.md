# STAINLESS Firestore Security Specification (Phase 0)

## 1. Data Invariants
1. An Order in `/orders/{orderId}` can only be created by a signed-in, email-verified user whose `request.auth.uid` matches `ownerUid`.
2. Document ID `{orderId}` must match `^STN-[0-9]{4}-[0-9]{4}$` and equal `request.resource.data.orderId`.
3. `createdAt` and `updatedAt` must equal `request.time` on creation; `createdAt`, `orderId`, and `ownerUid` are immutable after creation.
4. Initial `status` on create must equal `'Received — Pending Engineering Review'`. Only verified studio admins (`nhrafi.personal@gmail.com` or `/admins/{uid}`) may transition `status` or delete an order.
5. Client PII (`clientEmail`, `contactHandle`, `clientName`, `projectBrief`) is strictly readable (`get` and `list`) only by the owning user (`resource.data.ownerUid == request.auth.uid`) or a verified admin.
6. Once an order reaches terminal status `'Delivered — Spotless Production'`, non-admin owners cannot mutate any fields.
7. `/admins/{adminUid}` cannot be created, updated, or deleted via client SDKs (preventing privilege escalation).

## 2. Dirty Dozen Adversarial Payloads (Expected: PERMISSION_DENIED)
1. **Unauthenticated Order Create**: `auth = null`, valid order JSON -> Denied (`isVerifiedUser()` fails).
2. **Unverified Email Create**: `auth = { uid: 'u1', token: { email_verified: false } }` -> Denied (`email_verified == true` fails).
3. **Identity Spoofing on Create**: `auth.uid = 'u1'`, payload `ownerUid = 'u2'` -> Denied (`ownerUid == request.auth.uid` fails).
4. **Status Shortcutting on Create**: `status = 'Delivered — Spotless Production'` on create -> Denied.
5. **Shadow / Ghost Field on Create**: valid order + `{ isPaid: true }` -> Denied (`keys().hasOnly(...)` fails).
6. **ID Poisoning on Path**: `orderId = 'bad..id..' + 'x'.repeat(200)` -> Denied (`isValidId` + regex guard fails).
7. **Timestamp Spoofing**: `createdAt = '2020-01-01'` string or non-`request.time` timestamp -> Denied.
8. **Cross-Tenant PII Read**: `auth.uid = 'u2'` reading `/orders/STN-2026-4108` owned by `'u1'` -> Denied.
9. **Blanket List Scraping**: `auth.uid = 'u2'` running collection query on `/orders` without `where('ownerUid', '==', 'u2')` -> Denied by `allow list`.
10. **Non-Admin Status Escalation on Update**: owner `'u1'` attempts `{ status: 'Delivered — Spotless Production' }` -> Denied (`affectedKeys().hasOnly(...)` + `status == existing().status` fails).
11. **Terminal State Mutation**: owner `'u1'` updates `projectBrief` after status is `'Delivered — Spotless Production'` -> Denied.
12. **Self-Admin Escalation**: `'u1'` creates `/admins/u1` with `{ role: 'admin' }` -> Denied (`allow create: if false`).
