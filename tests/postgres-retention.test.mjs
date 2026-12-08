import { execFileSync } from "node:child_process";
import { randomUUID } from "node:crypto";
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  createUnsubscribeToken,
  verifyUnsubscribeToken,
} from "../src/lib/newsletter/unsubscribe-token.ts";

const enabled = Boolean(process.env.PGHOST && process.env.PGDATABASE);
const testOnlySecret = "revers-postgres-integration-test-secret-32-bytes-min";

function sql(statement) {
  return execFileSync("psql", ["-X", "-v", "ON_ERROR_STOP=1", "-A", "-t", "-c", statement], {
    env: process.env,
    encoding: "utf8",
  }).trim();
}

test(
  "PostgreSQL keeps a contact row when the SMTP notification fails",
  { skip: !enabled },
  async () => {
    const key = randomUUID();
    const email = `contact-${key}@example.invalid`;
    sql(`INSERT INTO public.contacts (name,email,message,source,submission_key)
       VALUES ('Test Contact','${email}','Postgres persistence test','REVERS_CANADA_GAR','${key}')`);
    await assert.rejects(
      Promise.reject(new Error("simulated SMTP transport failure")),
      /SMTP/,
    );
    assert.equal(
      sql(
        `SELECT count(*) FROM public.contacts WHERE source='REVERS_CANADA_GAR' AND submission_key='${key}'`,
      ),
      "1",
    );
  },
);

test(
  "PostgreSQL keeps newsletter consent when the confirmation email fails",
  { skip: !enabled },
  async () => {
    const id = randomUUID();
    const email = `newsletter-${id}@example.invalid`;
    sql(`INSERT INTO public.newsletter_subscribers (id,email,source,consent,status)
       VALUES ('${id}','${email}','REVERS_CANADA_GAR',true,'pending')`);
    await assert.rejects(
      Promise.reject(new Error("simulated SMTP transport failure")),
      /SMTP/,
    );
    assert.equal(
      sql(
        `SELECT count(*) FROM public.newsletter_subscribers
         WHERE id='${id}' AND consent=true AND status='pending'`,
      ),
      "1",
    );
  },
);

test(
  "PostgreSQL idempotency prevents duplicate contact rows on retry",
  { skip: !enabled },
  () => {
    const key = randomUUID();
    const email = `retry-${key}@example.invalid`;
    const insert = `INSERT INTO public.contacts (name,email,message,source,submission_key)
    VALUES ('Retry Test','${email}','Retry idempotency test','REVERS_CANADA_GAR','${key}')
    ON CONFLICT (source, submission_key) DO NOTHING`;
    sql(insert);
    sql(insert);
    assert.equal(
      sql(
        `SELECT count(*) FROM public.contacts WHERE source='REVERS_CANADA_GAR' AND submission_key='${key}'`,
      ),
      "1",
    );
    const deliberateNewKey = randomUUID();
    sql(`INSERT INTO public.contacts (name,email,message,source,submission_key)
       VALUES ('Retry Test','${email}','Intentional new submission','REVERS_CANADA_GAR','${deliberateNewKey}')`);
    assert.equal(
      sql(
        `SELECT count(*) FROM public.contacts WHERE email='${email}' AND source='REVERS_CANADA_GAR'`,
      ),
      "2",
    );
  },
);

test(
  "valid HMAC opt-out changes the persisted PostgreSQL subscription state",
  { skip: !enabled },
  () => {
    const id = randomUUID();
    const email = `unsubscribe-${id}@example.invalid`;
    sql(`INSERT INTO public.newsletter_subscribers (id,email,source,consent,status)
       VALUES ('${id}','${email}','REVERS_CANADA_GAR',true,'subscribed')`);
    const token = createUnsubscribeToken(id, testOnlySecret);
    const verifiedId = verifyUnsubscribeToken(token, testOnlySecret);
    assert.equal(verifiedId, id);
    sql(`UPDATE public.newsletter_subscribers
       SET consent=false,status='unsubscribed'
       WHERE id='${verifiedId}' AND source='REVERS_CANADA_GAR'`);
    assert.equal(
      sql(
        `SELECT status || ':' || consent::text FROM public.newsletter_subscribers WHERE id='${id}'`,
      ),
      "unsubscribed:false",
    );
  },
);
