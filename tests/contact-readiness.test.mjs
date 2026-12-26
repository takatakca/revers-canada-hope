import assert from "node:assert/strict";
import test from "node:test";
import { contactSchemaReady } from "../src/lib/contact-readiness.ts";

function contactsProbe(response) {
  return {
    from(table) {
      assert.equal(table, "contacts");
      return this;
    },
    select(columns, options) {
      assert.deepEqual(options, { head: true });
      assert.deepEqual(columns.split(/,\s*/), ["id", "created_at", "source", "submission_key"]);
      return this;
    },
    limit(count) {
      assert.equal(count, 1);
      return this;
    },
    abortSignal(signal) {
      assert.ok(signal instanceof AbortSignal);
      return response;
    },
  };
}

test("an empty migrated contacts table is ready without reading any records", async () => {
  const db = contactsProbe({ status: 200, data: null, error: null });
  assert.equal(await contactSchemaReady(db), true);
});

test("a missing submission_key blocks readiness", async () => {
  const db = contactsProbe({ status: 400, error: { code: "42703" } });
  assert.equal(await contactSchemaReady(db), false);
});

test("a failed HEAD with no error body cannot pass as ready", async () => {
  const db = contactsProbe({ status: 503, error: null });
  assert.equal(await contactSchemaReady(db), false);
});
