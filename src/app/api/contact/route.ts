import { Resend } from "resend";
import { checkField, type FieldKey } from "@/lib/contact";
import { site } from "@/lib/site";

const keys: FieldKey[] = ["name", "email", "phone", "message"];

/** A light limit per visitor. It resets whenever Vercel starts a fresh copy of the server. */
const LIMIT = 5;
const WINDOW = 10 * 60 * 1000;
const recent = new Map<string, number[]>();

function tooMany(visitor: string) {
  const now = Date.now();
  if (recent.size > 1000) recent.clear();
  const times = (recent.get(visitor) ?? []).filter((time) => now - time < WINDOW);
  times.push(now);
  recent.set(visitor, times);
  return times.length > LIMIT;
}

const fail = (error: string, status: number) => Response.json({ error }, { status });

export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => null);
  if (!body || typeof body !== "object") return fail("The message didn’t arrive in one piece. Try again.", 400);
  const input = body as Record<string, unknown>;

  // Bots fill in the hidden field. Tell them it worked and send nothing.
  if (input.website) return Response.json({ ok: true });

  const values = {} as Record<FieldKey, string>;
  for (const key of keys) {
    const raw = input[key];
    const value = typeof raw === "string" ? raw.trim() : "";
    const problem = checkField(key, value);
    if (problem) return fail(`Check your ${key}. ${problem}`, 400);
    values[key] = value;
  }

  const visitor = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (tooMany(visitor)) return fail("That’s a lot of messages in a short time. Try again in ten minutes.", 429);

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey || !site.email) {
    console.error("The contact form needs RESEND_API_KEY and NEXT_PUBLIC_CONTACT_EMAIL.");
    return fail("The form isn’t connected yet.", 503);
  }

  const { error } = await new Resend(apiKey).emails.send({
    from: process.env.CONTACT_FROM || "Portfolio <onboarding@resend.dev>",
    to: site.email,
    replyTo: values.email,
    subject: `New message from ${values.name.replace(/\s+/g, " ")}`,
    text: `Name: ${values.name}\nEmail: ${values.email}\nPhone: ${values.phone || "Not given"}\n\n${values.message}\n`,
  });
  if (error) {
    console.error("Resend could not send the message:", error);
    return fail("The message didn’t send. Try again in a minute.", 502);
  }
  return Response.json({ ok: true });
}
