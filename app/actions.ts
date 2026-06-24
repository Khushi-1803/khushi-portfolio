"use server";

import { Resend } from "resend";
import { z } from "zod";
import { headers } from "next/headers";
import { profile } from "@/lib/content";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters.").max(80),
  email: z.string().trim().email("Enter a valid email address.").max(120),
  subject: z.string().trim().min(4, "Subject must be at least 4 characters.").max(120),
  message: z.string().trim().min(10, "Message must be at least 10 characters.").max(1600),
  company: z.string().max(0, "Spam protection rejected this message.").optional().or(z.literal("")),
});

type ContactState = {
  ok: boolean;
  message: string;
};

const hits = new Map<string, number[]>();
const WINDOW_MS = 60 * 1000;
const MAX_HITS = 3;

function rateLimit(key: string) {
  const now = Date.now();
  const freshHits = (hits.get(key) ?? []).filter((time) => now - time < WINDOW_MS);
  if (freshHits.length >= MAX_HITS) {
    hits.set(key, freshHits);
    return false;
  }
  hits.set(key, [...freshHits, now]);
  return true;
}

export async function sendContactEmail(_prevState: ContactState, formData: FormData): Promise<ContactState> {
  const parsed = contactSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    subject: formData.get("subject"),
    message: formData.get("message"),
    company: formData.get("company"),
  });

  if (!parsed.success) {
    return {
      ok: false,
      message: parsed.error.issues[0]?.message ?? "Please check the form and try again.",
    };
  }

  const headersList = await headers();
  const ip =
    headersList.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    headersList.get("x-real-ip") ??
    "local";

  if (!rateLimit(ip)) {
    return {
      ok: false,
      message: "Too many messages in a short time. Please wait a minute and try again.",
    };
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return {
      ok: false,
      message: "Email delivery is not configured yet. Add RESEND_API_KEY in the deployment environment.",
    };
  }

  try {
    const resend = new Resend(apiKey);
    const { name, email, subject, message } = parsed.data;

    await resend.emails.send({
      from: "Khushi Portfolio <onboarding@resend.dev>",
      to: profile.email,
      replyTo: email,
      subject: `Portfolio inquiry: ${subject}`,
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        `Subject: ${subject}`,
        "",
        message,
      ].join("\n"),
    });

    return {
      ok: true,
      message: "Message sent. Khushi will get back to you soon.",
    };
  } catch {
    return {
      ok: false,
      message: "The email service could not send this message. Please try again later.",
    };
  }
}
