import "server-only";
import nodemailer from "nodemailer";
import type { DemoValues } from "./demo";

function env(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Missing environment variable ${name}`);
  return value;
}

/** Emails a demo request. Throws if the mail server doesn't accept it. */
export async function sendDemoRequest(values: DemoValues): Promise<void> {
  const port = Number(env("SMTP_PORT"));

  const transport = nodemailer.createTransport({
    host: env("SMTP_HOST"),
    port,
    secure: port === 465,
    requireTLS: port === 587,
    auth: { user: env("SMTP_USER"), pass: env("SMTP_PASS") },
    // Fail while the visitor is still waiting, rather than after nodemailer's 2 minutes.
    connectionTimeout: 8_000,
    greetingTimeout: 8_000,
    socketTimeout: 10_000,
  });

  await transport.sendMail({
    from: { name: "Pharmaware website", address: env("DEMO_FROM_EMAIL") },
    to: env("DEMO_TO_EMAIL"),
    replyTo: { name: values.name, address: values.email },
    subject: `Demo request: ${values.pharmacy}`,
    text: [
      `Name: ${values.name}`,
      `Pharmacy: ${values.pharmacy}`,
      `Email: ${values.email}`,
      `Phone: ${values.phone || "Not given"}`,
      "",
      "How many tills and branches?",
      values.size || "Not given",
    ].join("\n"),
  });
}
