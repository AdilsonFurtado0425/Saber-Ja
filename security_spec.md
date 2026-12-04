# Saber Já — Firestore Security Specification (Phase 0 TDD)

## 1. Data Invariants
1. Every document ID (`quizId`, `questionId`, `userId`, `attemptId`) must match `^[a-zA-Z0-9_-]+$` and be <= 128 characters.
2. Only verified authenticated users (`request.auth != null && request.auth.token.email_verified == true`) may create, update, or delete quizzes, questions, or private attempts.
3. A `Question` under `/quizzes/{quizId}/questions/{questionId}` cannot exist or be modified unless its parent `/quizzes/{quizId}` exists and belongs to `request.auth.uid`.
4. `ownerUid`, `id`, `quizId`, and `createdAt` are immutable after creation; `createdAt` and `updatedAt` must equal `request.time`.
5. No client may list all quizzes across the database (`allow list` on `/quizzes` requires `existing().ownerUid == request.auth.uid`). Unauthenticated or cross-device recipients may fetch a shared quiz and its questions only when `isPublic == true`.
6. User attempts under `/users/{userId}/attempts/{attemptId}` are strictly private to `userId == request.auth.uid`.

## 2. Dirty Dozen Adversarial Payloads
1. **Identity Spoofing (Quiz Create):** Setting `ownerUid` to another user's UID -> `PERMISSION_DENIED`.
2. **Ghost Field Injection (Shadow Update):** Adding `{ isAdmin: true }` or `{ isVerified: true }` during quiz create or update -> `PERMISSION_DENIED`.
3. **Unverified Email Write:** Writing a quiz with `email_verified: false` -> `PERMISSION_DENIED`.
4. **Path ID Poisoning:** Using a 200-char or slash/dot-containing `quizId` -> `PERMISSION_DENIED`.
5. **Orphan Question Write:** Creating a question under a non-existent `quizId` or another user's `quizId` -> `PERMISSION_DENIED`.
6. **Privilege/Visibility Desync on Question:** Setting `question.isPublic != parentQuiz.isPublic` or `question.ownerUid != parentQuiz.ownerUid` -> `PERMISSION_DENIED`.
7. **Timestamp Forgery:** Supplying a client-backdated `createdAt` or `updatedAt != request.time` -> `PERMISSION_DENIED`.
8. **Immutable Field Mutation:** Attempting to change `ownerUid` or `createdAt` on quiz update -> `PERMISSION_DENIED`.
9. **Blanket List Scraping:** Listing `/quizzes` without filtering by own `ownerUid` (or querying another user's private quizzes) -> `PERMISSION_DENIED`.
10. **Invalid Option Array Poisoning:** Submitting `< 2` or `> 6` options, or non-string/empty option 0 -> `PERMISSION_DENIED`.
11. **Out-of-Bounds Answer Index:** Submitting `correctIndex: 99` when `options.size() == 2` -> `PERMISSION_DENIED`.
12. **Cross-User Attempt Snooping:** Reading or writing `/users/{otherUid}/attempts/{attemptId}` -> `PERMISSION_DENIED`.
