# Security Specification & Threat Model

## 1. Data Invariants
1. Courses in `/courses/{courseId}` can only be created, updated, or deleted by an authenticated Admin (`0777101011@admin.local` via password provider, or verified owner email) or an active Content Editor in `/employees`.
2. Storefront settings in `/settings/{settingId}` (WhatsApp number, pricing, slots) can only be modified by an authenticated Admin.
3. Employee records in `/employees/{employeeId}` can only be read, created, updated, or deleted by an authenticated Admin.
4. Student access records in `/users/{phoneId}` cannot be listed (`allow list`) by unauthenticated callers—preventing enumeration of customer phone numbers.
5. Unauthenticated students can only `get` a specific `/users/{phoneId}` document matching `^7[0-9]{8}$` and can only perform a one-time `deviceId` binding when `existing().deviceId == null` and `existing().active == true`, modifying strictly `['deviceId', 'lastLoginAt', 'updatedAt']`. They cannot modify `plan`, `active`, `unlockedCourses`, or `amountPaid`, nor overwrite an existing `deviceId`.
6. All document IDs, strings, and arrays have strict type and size limits (`maxLength`, `.size() <= N`) to prevent resource exhaustion and shadow-field injection.

## 2. Dirty Dozen Adversarial Payloads (Must All Fail)
1. Unauthenticated `create` on `/courses/hacked` -> `PERMISSION_DENIED`
2. Unauthenticated `update` on `/settings/appConfig` to hijack `whatsappNumber` -> `PERMISSION_DENIED`
3. Unauthenticated `list` query on `/users` to scrape student phone numbers -> `PERMISSION_DENIED`
4. Student `update` on `/users/771234567` adding `plan: "bundle"` alongside `deviceId` -> `PERMISSION_DENIED`
5. Student `update` on `/users/771234567` overwriting an already-bound `deviceId` (`existing().deviceId != null`) -> `PERMISSION_DENIED`
6. Student `update` on `/users/771234567` setting `active: true` on a suspended account -> `PERMISSION_DENIED`
7. Admin write on `/courses/c1` with a shadow field `isVerified: true` -> `PERMISSION_DENIED`
8. Admin write on `/courses/c1` with a 2KB document ID (`isValidId` fails) -> `PERMISSION_DENIED`
9. Admin write on `/users/badphone` where `phoneId` does not match `^7[0-9]{8}$` -> `PERMISSION_DENIED`
10. Unauthenticated `read` or `write` on `/employees/emp1` -> `PERMISSION_DENIED`
11. Unauthenticated `delete` on `/courses/course-1` -> `PERMISSION_DENIED`
12. Spoofed Google token with `email_verified: false` claiming admin email -> `PERMISSION_DENIED`
