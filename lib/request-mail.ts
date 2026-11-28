import nodemailer from "nodemailer";
import { requestUnavailable, type RequestResult } from "@/lib/request-result";

type RequestMessage = {
  subject: string;
  text: string;
  html: string;
};

export async function sendRequestMail(message: RequestMessage): Promise<RequestResult> {
  const simulated =
    process.env.NODE_ENV !== "production" || process.env.MAIL_DELIVERY === "preview";

  try {
    if (simulated) {
      const address = "preview@example.invalid";
      await nodemailer.createTransport({ jsonTransport: true }).sendMail({
        ...message,
        from: address,
        to: address,
      });
    } else {
      const from = process.env.GMAIL_USER;
      const to = process.env.EMAIL_TO;
      const pass = process.env.GMAIL_APPLICATION_SECRET;

      if (!from || !to || !pass) {
        console.error("Configuration SMTP des formulaires incomplète.");
        return requestUnavailable;
      }

      await nodemailer.createTransport({
        service: "Gmail",
        host: "smtp.gmail.com",
        port: 465,
        secure: true,
        auth: { user: from, pass },
      }).sendMail({ ...message, from, to });
    }

    return { success: true, simulated };
  } catch (error) {
    console.error("Échec du transport de formulaire.", error instanceof Error ? error.name : undefined);
    return requestUnavailable;
  }
}

const htmlEntities: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

export function escapeHtml(text: string) {
  return text.replace(/[&<>"']/g, (character) => htmlEntities[character]);
}

export function htmlLines(text: string) {
  return escapeHtml(text).replace(/\r\n?|\n/g, "<br>");
}
