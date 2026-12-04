/**
 * Adversarial Firestore security rules verification cases matching security_spec.md.
 * Documents all Dirty Dozen attack payloads expected to receive PERMISSION_DENIED.
 */
export const DIRTY_DOZEN_CASES = [
  { name: 'Identity Spoofing on Quiz Create', collection: 'quizzes', op: 'create', expected: 'PERMISSION_DENIED' },
  { name: 'Shadow Ghost Field Injection', collection: 'quizzes', op: 'update', expected: 'PERMISSION_DENIED' },
  { name: 'Unverified Email Write', collection: 'quizzes', op: 'create', expected: 'PERMISSION_DENIED' },
  { name: 'Path Variable ID Poisoning', collection: 'quizzes', op: 'create', expected: 'PERMISSION_DENIED' },
  { name: 'Orphaned Question Creation', collection: 'quizzes/missing/questions', op: 'create', expected: 'PERMISSION_DENIED' },
  { name: 'Parent/Child Visibility Desync', collection: 'quizzes/{id}/questions', op: 'create', expected: 'PERMISSION_DENIED' },
  { name: 'Client Timestamp Forgery', collection: 'quizzes', op: 'create', expected: 'PERMISSION_DENIED' },
  { name: 'Immutable ownerUid Mutation', collection: 'quizzes', op: 'update', expected: 'PERMISSION_DENIED' },
  { name: 'Blanket Quiz Collection Scrape', collection: 'quizzes', op: 'list', expected: 'PERMISSION_DENIED' },
  { name: 'Unbounded Question Options Array', collection: 'quizzes/{id}/questions', op: 'create', expected: 'PERMISSION_DENIED' },
  { name: 'Out-of-Bounds correctIndex', collection: 'quizzes/{id}/questions', op: 'create', expected: 'PERMISSION_DENIED' },
  { name: 'Cross-User Attempt Access', collection: 'users/{otherUid}/attempts', op: 'get', expected: 'PERMISSION_DENIED' }
];
