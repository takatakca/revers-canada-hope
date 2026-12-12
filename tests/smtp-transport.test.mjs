import { test } from "node:test";
import assert from "node:assert/strict";
import nodemailer from "nodemailer";
import { sendSmtpMessage, notifyNewContact } from "../src/lib/mail/smtp.server.ts";

test("SMTP uses strict TLS and closes transport without network access", async (t) => {
  const env = {
    SMTP_HOST: "smtp.invalid",
    SMTP_PORT: "587",
    SMTP_USER: "test",
    SMTP_PASSWORD: "fake",
    SMTP_FROM: "sender@example.invalid",
    SMTP_CONTACT_TO: "staff@example.invalid",
  };
  const previous = Object.fromEntries(Object.keys(env).map((key) => [key, process.env[key]]));
  Object.assign(process.env, env);
  t.after(() => {
    for (const [key, value] of Object.entries(previous)) {
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
  });
  let options,
    message,
    closed = 0,
    reject = false;
  t.mock.method(nodemailer, "createTransport", (config) => {
    options = config;
    return {
      async sendMail(payload) {
        message = payload;
        if (reject) throw new Error("simulated SMTP outage");
        return { accepted: [payload.to], rejected: [] };
      },
      close() {
        closed++;
      },
    };
  });
  await notifyNewContact();
  assert.equal(options.requireTLS, true);
  assert.equal(options.secure, false);
  assert.equal(options.tls.minVersion, "TLSv1.2");
  assert.equal(options.tls.rejectUnauthorized, true);
  assert.equal(message.to, env.SMTP_CONTACT_TO);
  assert.equal(
    message.text,
    "Une nouvelle demande est disponible dans le portail REVERS. Connectez-vous au portail sécurisé pour la consulter.",
  );
  process.env.SMTP_PORT = "465";
  await sendSmtpMessage("subscriber@example.invalid", "Confirmation", "Inscription enregistrée");
  assert.equal(options.secure, true);
  reject = true;
  await assert.rejects(
    sendSmtpMessage("subscriber@example.invalid", "Confirmation", "Inscription enregistrée"),
    /simulated SMTP outage/,
  );
  assert.equal(closed, 3);
});
