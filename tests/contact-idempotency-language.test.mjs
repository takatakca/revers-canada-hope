import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { test } from "node:test";
import {
  clearContactSubmissionKey,
  getContactSubmissionKey,
} from "../src/lib/contact-idempotency.ts";

const STORAGE_KEY = "revers_contact_pending_submission_v1";
const contact = {
  name: "Fixture",
  email: "contact@example.invalid",
  phone: "",
  subject: "Information",
  message: "Synthetic contact retry",
};

function mockStorage(t, blocked = false) {
  const values = new Map();
  const previousWindow = Object.getOwnPropertyDescriptor(globalThis, "window");
  const storage = {
    getItem(key) {
      if (blocked) throw new Error("Storage unavailable");
      return values.get(key) ?? null;
    },
    setItem(key, value) {
      if (blocked) throw new Error("Storage unavailable");
      values.set(key, value);
    },
    removeItem(key) {
      if (blocked) throw new Error("Storage unavailable");
      values.delete(key);
    },
  };

  Object.defineProperty(globalThis, "window", {
    configurable: true,
    value: { sessionStorage: storage },
  });

  t.after(() => {
    if (previousWindow) {
      Object.defineProperty(globalThis, "window", previousWindow);
    } else {
      delete globalThis.window;
    }
  });
  return storage;
}

test("keeps the same retry key after a language switch and changes it when the form changes", async (t) => {
  mockStorage(t);
  const first = await getContactSubmissionKey({ ...contact, lang: "fr" });
  assert.equal(await getContactSubmissionKey({ ...contact, lang: "es" }), first);
  assert.equal(await getContactSubmissionKey({ ...contact, lang: "en" }), first);

  const changed = await getContactSubmissionKey({ ...contact, subject: "Other", lang: "en" });
  assert.notEqual(changed, first);
  clearContactSubmissionKey(changed);
});

test("migrates a pending key saved by the old language-specific format", async (t) => {
  const storage = mockStorage(t);
  const legacyKey = "11111111-1111-4111-8111-111111111111";
  const legacyFingerprint = createHash("sha256")
    .update(JSON.stringify({ ...contact, lang: "en" }))
    .digest("hex");

  storage.setItem(STORAGE_KEY, JSON.stringify({ fingerprint: legacyFingerprint, key: legacyKey }));
  assert.equal(await getContactSubmissionKey({ ...contact, lang: "es" }), legacyKey);
  const pending = storage.getItem(STORAGE_KEY);
  assert.notEqual(JSON.parse(pending).fingerprint, legacyFingerprint);
  assert.doesNotMatch(pending, /example\.invalid|Synthetic contact retry/);

  clearContactSubmissionKey(legacyKey);
  assert.equal(storage.getItem(STORAGE_KEY), null);
  const next = await getContactSubmissionKey({ ...contact, lang: "es" });
  assert.notEqual(next, legacyKey);
  clearContactSubmissionKey(next);
});

test("keeps language-independent retry identity with browser storage blocked", async (t) => {
  mockStorage(t, true);
  const changedContact = { ...contact, message: "Second synthetic contact" };
  const key = await getContactSubmissionKey({ ...changedContact, lang: "en" });
  assert.equal(await getContactSubmissionKey({ ...changedContact, lang: "fr" }), key);
  clearContactSubmissionKey(key);
});
