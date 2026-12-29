"use client";

import { useRef, useState, type HTMLInputTypeAttribute, type KeyboardEvent } from "react";
import { checkField, type FieldKey } from "@/lib/contact";
import { emailLink, site } from "@/lib/site";

type Field = {
  key: FieldKey;
  question: string;
  example: string;
  short: string;
  type?: HTMLInputTypeAttribute;
  autoComplete?: string;
  inputMode?: "text" | "email" | "tel";
};

const fields: Field[] = [
  {
    key: "name",
    question: "What’s your name?",
    example: "Type your name",
    short: "name",
    type: "text",
    autoComplete: "name",
    inputMode: "text",
  },
  {
    key: "email",
    question: "What’s your email?",
    example: "name@example.com",
    short: "email",
    type: "email",
    autoComplete: "email",
    inputMode: "email",
  },
  {
    key: "phone",
    question: "What’s your contact number?",
    example: "Optional, with country code",
    short: "contact number",
    type: "tel",
    autoComplete: "tel",
    inputMode: "tel",
  },
  { key: "message", question: "What would you like to say?", example: "Type your message", short: "message" },
];

export function ContactTerminal() {
  const [step, setStep] = useState(0);
  const [returnTo, setReturnTo] = useState<number | null>(null);
  const [values, setValues] = useState<Partial<Record<FieldKey, string>>>({});
  const [draft, setDraft] = useState("");
  const [error, setError] = useState("");
  const [status, setStatus] = useState<"writing" | "sending" | "sent" | "failed">("writing");
  const input = useRef<HTMLInputElement | HTMLTextAreaElement | null>(null);

  const field: Field | undefined = fields[step];
  const reached = Math.max(step, returnTo ?? 0);
  const focusSoon = () => window.setTimeout(() => input.current?.focus({ preventScroll: true }), 60);

  function answer() {
    if (!field) return;
    const value = draft.trim();
    const problem = checkField(field.key, value);
    if (problem) return setError(problem);
    const next = returnTo ?? step + 1;
    const all = { ...values, [field.key]: value };
    setValues(all);
    setStep(next);
    setReturnTo(null);
    setError("");
    setDraft(fields[next] ? (all[fields[next].key] ?? "") : "");
    focusSoon();
  }

  function edit(n: number) {
    setReturnTo(reached);
    setStep(n);
    setDraft(values[fields[n].key] ?? "");
    setError("");
    setStatus("writing");
    focusSoon();
  }

  function restart() {
    setStep(0);
    setReturnTo(null);
    setValues({});
    setDraft("");
    setError("");
    setStatus("writing");
    focusSoon();
  }

  async function send() {
    setStatus("sending");
    setError("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, website: trap.current?.value ?? "" }),
      });
      if (response.ok) return setStatus("sent");
      const body: { error?: string } = await response.json().catch(() => ({}));
      setError(body.error ?? "The message didn’t send. Try again in a minute.");
    } catch {
      setError("The message didn’t send. Check your connection and try again.");
    }
    setStatus("failed");
  }

  // Enter answers, unless an input method is still composing a character.
  function onKey(e: KeyboardEvent) {
    if (e.key !== "Enter" || e.shiftKey || e.nativeEvent.isComposing) return;
    e.preventDefault();
    answer();
  }

  // Hidden from people. Only bots fill it in.
  const trap = useRef<HTMLInputElement>(null);

  return (
    <div
      className="glass dark"
      style={{
        width: "calc(100% - clamp(28px, 10vw, 160px))",
        maxWidth: "1040px",
        boxSizing: "border-box",
        margin: "calc(-1 * clamp(44px, 6vw, 88px)) auto 0",
        borderRadius: "26px",
        background: "rgba(8, 26, 20, .8)",
        color: "#ffffff",
        fontFamily: "var(--font-mono), ui-monospace, Menlo, Consolas, monospace",
        fontStretch: "87%",
        fontSize: "clamp(17px, 1.35vw, 20px)",
        lineHeight: 1.6,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "16px",
          padding: "14px clamp(18px, 2.4vw, 30px)",
          borderBottom: "1px solid rgba(255, 255, 255, .22)",
        }}
      >
        <span style={{ fontWeight: 600 }}>message debopriyo</span>
        <span aria-hidden="true" style={{ display: "flex", gap: "6px" }}>
          {fields.map((f, n) => (
            <span
              key={f.key}
              style={{
                width: "clamp(18px, 3vw, 36px)",
                height: "6px",
                borderRadius: "6px",
                background: n < reached ? "var(--ground)" : "rgba(255,255,255,.28)",
                transition: "background .3s",
              }}
            />
          ))}
        </span>
      </div>
      <div
        style={{
          padding: "clamp(20px, 2.6vw, 34px) clamp(18px, 2.4vw, 30px) clamp(24px, 3vw, 38px)",
          minHeight: "400px",
          boxSizing: "border-box",
        }}
      >
        <input ref={trap} name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="sr" />
        <p style={{ margin: 0, color: "#C9F0D8" }}>
          Hi, I’m Debopriyo. Four quick questions, then your message lands in my inbox.
        </p>
        {fields.map(
          (f, n) =>
            n < Math.min(reached, 4) &&
            n !== step && (
              <div key={f.key} style={{ marginTop: "20px" }}>
                <p style={{ margin: 0 }}>{f.question}</p>
                <p style={{ margin: "2px 0 0", display: "flex", gap: "14px", alignItems: "baseline" }}>
                  <span aria-hidden="true" style={{ color: "#F5B8CE" }}>
                    &gt;
                  </span>
                  <span
                    style={{ flex: 1, minWidth: 0, overflowWrap: "anywhere", whiteSpace: "pre-wrap", color: "#F5B8CE" }}
                  >
                    {values[f.key] || "Skipped"}
                  </span>
                  {status !== "sent" && status !== "sending" && (
                    <button
                      type="button"
                      onClick={() => edit(n)}
                      aria-label={`Edit your ${f.short}`}
                      style={{
                        background: "none",
                        border: 0,
                        padding: "8px 0",
                        color: "#C9F0D8",
                        fontFamily: "inherit",
                        fontSize: "clamp(17px, 1.3vw, 19px)",
                        textDecoration: "underline",
                      }}
                    >
                      Edit
                    </button>
                  )}
                </p>
              </div>
            ),
        )}
        {field && (
          <div style={{ marginTop: "20px" }}>
            <label htmlFor="cli" className={step % 2 ? "typeB" : "typeA"} style={{ display: "block", fontWeight: 600 }}>
              {field.question}
            </label>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "14px", alignItems: "flex-end", marginTop: "4px" }}>
              <span
                aria-hidden="true"
                className="caret"
                style={{ color: "#F5B8CE", padding: "6px 0", fontWeight: 700 }}
              >
                &gt;
              </span>
              {field.key !== "message" ? (
                <input
                  id="cli"
                  ref={(el) => {
                    input.current = el;
                  }}
                  className="cli"
                  style={{ flex: "1 1 200px", minWidth: 0, width: "auto" }}
                  type={field.type}
                  name={field.key}
                  autoComplete={field.autoComplete}
                  inputMode={field.inputMode}
                  enterKeyHint="next"
                  placeholder={field.example}
                  value={draft}
                  onChange={(e) => {
                    setDraft(e.target.value);
                    setError("");
                  }}
                  onKeyDown={onKey}
                  aria-describedby="clinote"
                />
              ) : (
                <textarea
                  id="cli"
                  ref={(el) => {
                    input.current = el;
                  }}
                  className="cli"
                  name="message"
                  rows={3}
                  style={{ flex: "1 1 200px", minWidth: 0, width: "auto" }}
                  placeholder={field.example}
                  value={draft}
                  onChange={(e) => {
                    setDraft(e.target.value);
                    setError("");
                  }}
                  onKeyDown={onKey}
                  aria-describedby="clinote"
                />
              )}
              <button
                type="button"
                onClick={answer}
                style={{
                  minHeight: "46px",
                  padding: "10px 22px",
                  borderRadius: "40px",
                  fontFamily: "inherit",
                  fontSize: "clamp(17px, 1.3vw, 20px)",
                  fontWeight: 600,
                  border: 0,
                  background: "var(--ground)",
                  color: "#0E3326",
                }}
              >
                {field.key === "phone" && !draft.trim() ? "Skip" : "Next"}
              </button>
            </div>
            <p
              id="clinote"
              role="status"
              style={{
                margin: "12px 0 0",
                minHeight: "1.6em",
                fontSize: "clamp(17px, 1.3vw, 19px)",
                color: error ? "#FFC2D2" : "#A9C6B8",
              }}
            >
              {error ||
                (field.key === "message"
                  ? "Press Enter to continue, Shift and Enter for a new line."
                  : "Press Enter to continue.")}
            </p>
          </div>
        )}
        {step === 4 && status !== "sent" && (
          <div style={{ marginTop: "26px" }}>
            <p className="typeA" style={{ margin: 0, fontWeight: 600 }}>
              That’s everything. Send it?
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "14px" }}>
              <button
                type="button"
                onClick={send}
                disabled={status === "sending"}
                style={{
                  minHeight: "46px",
                  padding: "10px 22px",
                  borderRadius: "40px",
                  fontFamily: "inherit",
                  fontSize: "clamp(17px, 1.3vw, 20px)",
                  fontWeight: 600,
                  border: 0,
                  background: "var(--ground)",
                  color: "#0E3326",
                }}
              >
                {status === "sending" ? "Sending" : "Send message"}
              </button>
              <button
                type="button"
                onClick={restart}
                style={{
                  minHeight: "46px",
                  padding: "10px 22px",
                  borderRadius: "40px",
                  fontFamily: "inherit",
                  fontSize: "clamp(17px, 1.3vw, 20px)",
                  fontWeight: 600,
                  border: "2px solid rgba(255, 255, 255, .5)",
                  background: "none",
                  color: "#ffffff",
                }}
              >
                Start again
              </button>
            </div>
            {status === "failed" && (
              <p role="alert" style={{ margin: "16px 0 0", color: "#FFC2D2" }}>
                {error}
                {site.email && (
                  <>
                    {" "}
                    You can also email{" "}
                    <a {...emailLink} style={{ color: "#F5B8CE" }}>
                      {site.email}
                    </a>
                    .
                  </>
                )}
              </p>
            )}
          </div>
        )}
        {status === "sent" && (
          <div role="status" style={{ marginTop: "26px" }}>
            <p className="typeA" style={{ margin: 0, fontWeight: 600, color: "#F5B8CE" }}>
              Thanks, {values.name?.split(" ")[0]}. Your message is on its way.
            </p>
            <p style={{ margin: "8px 0 0" }}>It goes straight to my inbox, and I’ll reply to {values.email}.</p>
            <button
              type="button"
              onClick={restart}
              style={{
                minHeight: "46px",
                padding: "10px 22px",
                borderRadius: "40px",
                fontFamily: "inherit",
                fontSize: "clamp(17px, 1.3vw, 20px)",
                fontWeight: 600,
                marginTop: "16px",
                border: "2px solid rgba(255, 255, 255, .5)",
                background: "none",
                color: "#ffffff",
              }}
            >
              Write another
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
