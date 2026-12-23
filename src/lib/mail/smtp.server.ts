import nodemailer from "nodemailer";

function required(name: string): string {
  const value = process.env[name];
  if (!value || /[\r\n]/.test(value)) throw new Error("SMTP configuration missing or invalid");
  return value;
}

export async function sendSmtpMessage(to: string, subject: string, text: string): Promise<void> {
  const port = Number(required("SMTP_PORT"));
  if (port !== 465 && port !== 587) throw new Error("Unsupported SMTP port");
  const transport = nodemailer.createTransport({
    host: required("SMTP_HOST"),
    port,
    secure: port === 465,
    requireTLS: true,
    tls: { minVersion: "TLSv1.2", rejectUnauthorized: true },
    auth: { user: required("SMTP_USER"), pass: required("SMTP_PASSWORD") },
    connectionTimeout: 5000,
    greetingTimeout: 5000,
    socketTimeout: 10000,
    disableFileAccess: true,
    disableUrlAccess: true,
  });
  try {
    const result = await transport.sendMail({
      from: required("SMTP_FROM"),
      to,
      subject,
      text,
    });
    if (result.rejected.length || !result.accepted.length) throw new Error("SMTP recipient rejected");
  } finally {
    transport.close();
  }
}

export async function notifyNewContact(): Promise<void> {
  await sendSmtpMessage(
    required("SMTP_CONTACT_TO"),
    "REVERS CANADA — Nouvelle demande",
    "Une nouvelle demande est disponible dans le portail REVERS. Connectez-vous au portail sécurisé pour la consulter.",
  );
}
