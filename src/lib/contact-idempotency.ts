type ContactFingerprintInput = {
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  message: string;
  lang?: string;
};

type PendingSubmission = { fingerprint: string; key: string };

const STORAGE_KEY = "revers_contact_pending_submission_v1";
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
let memoryPending: PendingSubmission | null = null;

async function fingerprint(contact: object): Promise<string> {
  const digest = await globalThis.crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(JSON.stringify(contact)),
  );
  return Array.from(new Uint8Array(digest), (byte) =>
    byte.toString(16).padStart(2, "0"),
  ).join("");
}

/**
 * Reuses one opaque UUID while the same submission is retried. Only a SHA-256
 * fingerprint and UUID are kept in sessionStorage; family/contact content is
 * never persisted in browser storage. Changed content gets a fresh key.
 */
export async function getContactSubmissionKey(
  input: ContactFingerprintInput,
): Promise<string> {
  const contact = {
    name: input.name.trim(),
    email: input.email.trim().toLowerCase(),
    phone: input.phone ?? "",
    subject: input.subject ?? "",
    message: input.message,
  };

  // Pending keys written before this change also included the UI language.
  const previousLanguages = new Set(["fr", "en", "es", input.lang ?? "fr"]);
  const [currentFingerprint, ...previousFingerprints] = await Promise.all([
    fingerprint(contact),
    ...Array.from(previousLanguages, (lang) => fingerprint({ ...contact, lang })),
  ]);
  let pending = memoryPending;

  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (raw) pending = JSON.parse(raw) as PendingSubmission;
  } catch {
    // Private browsing/storage restrictions fall back to in-memory retries.
  }

  const previousKey =
    pending &&
    UUID.test(pending.key) &&
    (pending.fingerprint === currentFingerprint ||
      previousFingerprints.includes(pending.fingerprint))
      ? pending.key
      : undefined;

  const next = {
    fingerprint: currentFingerprint,
    key: previousKey ?? globalThis.crypto.randomUUID(),
  };
  memoryPending = next;
  try {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // The React page can still retry with the in-memory key while it stays open.
  }
  return next.key;
}

export function clearContactSubmissionKey(key: string): void {
  if (memoryPending?.key === key) memoryPending = null;
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (raw && (JSON.parse(raw) as PendingSubmission).key === key) {
      window.sessionStorage.removeItem(STORAGE_KEY);
    }
  } catch {
    // Storage is optional; server-side uniqueness remains authoritative.
  }
}
