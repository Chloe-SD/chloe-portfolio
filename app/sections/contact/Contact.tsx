"use client";
import { useForm, ValidationError } from "@formspree/react";

export default function ContactForm() {
  const [state, handleSubmit] = useForm("mqazjbad"); // ← Formspree form ID

  if (state.succeeded) {
    return (
      <div
        className="surface-card p-8 text-center"
        role="status"
        aria-live="polite"
      >
        <h3 className="mb-2 font-display text-2xl font-semibold text-[var(--accent)]">Message sent!</h3>
        <p className="text-slate-300">Thanks for reaching out — I’ll reply within 1–2 business days.</p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="surface-card grid gap-5 p-6 sm:p-8"
      aria-labelledby="contact-title"
    >
      {/* spam honeypot */}
      <input type="text" name="_gotcha" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      {/* optional subject to tag submissions */}
      <input type="hidden" name="subject" value="New inquiry from codebychloe.com" />
      <h2 id="contact-title" className="font-display text-2xl font-semibold text-white">Contact Chloe</h2>
      <div>
        <label className="mb-2 block text-sm font-medium text-slate-300" htmlFor="name">
          Name<span aria-hidden="true" className="text-[var(--accent)]">*</span>
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          aria-required="true"
          maxLength={60}
          placeholder="Your name"
          className="w-full rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white placeholder:text-slate-600"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-slate-300" htmlFor="email">
          Email<span aria-hidden="true" className="text-[var(--accent)]">*</span>
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          aria-required="true"
          maxLength={100}
          placeholder="your.email@company.com"
          className="w-full rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white placeholder:text-slate-600"
        />
        <ValidationError prefix="Email" field="email" errors={state.errors} className="mt-1 text-sm text-rose-300" />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-slate-300" htmlFor="message">
          Message<span aria-hidden="true" className="text-[var(--accent)]">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          required
          aria-required="true"
          maxLength={1000}
          placeholder="Tell me what you would like to discuss..."
          className="w-full rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white placeholder:text-slate-600"
        />
        <ValidationError prefix="Message" field="message" errors={state.errors} className="mt-1 text-sm text-rose-300" />
      </div>

      <p id="contact-note" className="text-xs leading-relaxed text-slate-500">Your info is used only to respond to your message. No marketing emails.</p>

      <div className="flex items-center gap-3">
        <button
          type="submit"
          disabled={state.submitting}
          className="inline-flex min-h-12 items-center rounded-full bg-[var(--accent)] px-6 font-semibold text-slate-950 transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-60"
        >
          {state.submitting ? "Sending…" : "Send Message"}
        </button>
        
      </div>
    </form>
  );
}