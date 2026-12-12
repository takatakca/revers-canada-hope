import { test } from "node:test";
import assert from "node:assert/strict";
import {
  createUnsubscribeToken,
  verifyUnsubscribeToken,
} from "../src/lib/newsletter/unsubscribe-token.ts";

test("newsletter opt-out token is scoped to one subscriber and rejects tampering", () => {
  const id = "12345678-1234-4234-8234-123456789abc";
  const other = "12345678-1234-4234-8234-123456789abd";
  const secret = "a".repeat(32);
  const token = createUnsubscribeToken(id, secret);
  assert.equal(verifyUnsubscribeToken(token, secret), id);
  assert.equal(verifyUnsubscribeToken(token.replace(id, other), secret), null);
  assert.equal(verifyUnsubscribeToken(token, "b".repeat(32)), null);
  assert.equal(verifyUnsubscribeToken(token, undefined), null);
  assert.equal(verifyUnsubscribeToken(token + ".", secret), null);
  assert.throws(() => createUnsubscribeToken(id, "short"));
});
