"use client";

import { useState, type FormEvent } from "react";
import { profile } from "@/content/profile";
import { ArrowRight, Check, Spinner } from "./Icons";

type Status = { state: "idle" } | { state: "sending" } | { state: "success" } | { state: "error"; message: string };

const inputClass =
  "mt-2 block w-full rounded-xl border border-line bg-bg px-4 py-3 text-[15px] text-fg placeholder:text-faint transition focus:border-accent focus:outline-none focus:ring-4 focus:ring-accent/15 aria-[invalid=true]:border-red-500";

export function ContactForm() {
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setStatus({ state: "sending" });
    setErrors({});
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; errors?: Record<string, string> };
      if (res.ok && json.ok) {
        setStatus({ state: "success" });
        form.reset();
        return;
      }
      if (json.errors) setErrors(json.errors);
      setStatus({ state: "error", message: json.error ?? "Please check the highlighted fields." });
    } catch {
      setStatus({ state: "error", message: "Network error. Please check your connection and try again." });
    }
  }

  if (status.state === "success") {
    return (
      <div className="card flex flex-col items-start p-8" role="status" aria-live="polite">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-success/15 text-success">
          <Check size={20} />
        </span>
        <h3 className="mt-5 text-xl font-semibold tracking-tight">Message sent. Thank you.</h3>
        <p className="mt-2 text-muted">I&apos;ve received your message and will get back to you as soon as I can.</p>
        <button type="button" onClick={() => setStatus({ state: "idle" })} className="mt-6 text-sm font-medium text-accent">
          Send another message
        </button>
      </div>
    );
  }

  const field = (name: string) => ({
    name,
    id: `contact-${name}`,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `contact-${name}-error` : undefined,
  });

  return (
    <form onSubmit={onSubmit} noValidate className="card relative grid gap-5 p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="text-sm font-medium">
            Name
          </label>
          <input {...field("name")} type="text" autoComplete="name" required maxLength={120} className={inputClass} placeholder="Your name" />
          {errors.name && <p id="contact-name-error" className="mt-1.5 text-xs text-red-500">{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="contact-email" className="text-sm font-medium">
            Email
          </label>
          <input {...field("email")} type="email" autoComplete="email" required maxLength={200} className={inputClass} placeholder="you@company.com" />
          {errors.email && <p id="contact-email-error" className="mt-1.5 text-xs text-red-500">{errors.email}</p>}
        </div>
      </div>
      <div>
        <label htmlFor="contact-subject" className="text-sm font-medium">
          Subject <span className="font-normal text-faint">(optional)</span>
        </label>
        <input {...field("subject")} type="text" maxLength={160} className={inputClass} placeholder="Partnership, role, project…" />
        {errors.subject && <p id="contact-subject-error" className="mt-1.5 text-xs text-red-500">{errors.subject}</p>}
      </div>
      <div>
        <label htmlFor="contact-message" className="text-sm font-medium">
          Message
        </label>
        <textarea {...field("message")} required rows={6} maxLength={5000} className={`${inputClass} resize-y`} placeholder="Tell me a little about what you have in mind." />
        {errors.message && <p id="contact-message-error" className="mt-1.5 text-xs text-red-500">{errors.message}</p>}
      </div>
      {/* Honeypot: hidden from people, tempting for bots */}
      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden>
        <label htmlFor="contact-company_website">Company website</label>
        <input id="contact-company_website" name="company_website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {status.state === "error" && (
        <div role="alert" className="rounded-xl border border-red-500/30 bg-red-500/5 px-4 py-3 text-sm text-red-600 dark:text-red-400">
          {status.message}{" "}
          <a href={`mailto:${profile.email}`} className="font-medium underline underline-offset-2">
            {profile.email}
          </a>
        </div>
      )}

      <div className="flex flex-col-reverse gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-faint">Your details are only used to reply to you.</p>
        <button
          type="submit"
          disabled={status.state === "sending"}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-accent-fg transition hover:opacity-90 disabled:opacity-60"
        >
          {status.state === "sending" ? (
            <>
              <Spinner size={16} /> Sending…
            </>
          ) : (
            <>
              Send message <ArrowRight size={16} />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
