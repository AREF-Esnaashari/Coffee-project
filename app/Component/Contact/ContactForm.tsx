import { Send } from 'lucide-react';

export default function ContactForm() {
  return (
    <div className="rounded-3xl border border-border bg-card p-6 sm:p-8">
      <p className="font-accent text-sm tracking-[0.35em] text-coffee-600 dark:text-gold">
        SEND A NOTE
      </p>
      <h2 className="mt-3 font-display text-2xl font-bold sm:text-3xl">How can we help?</h2>
      <p className="mt-2 text-sm text-muted-foreground">
        We reply to every message within one working day.
      </p>

      <form className="mt-6 flex flex-col gap-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="flex flex-col gap-2">
            <label htmlFor="contact-name" className="text-sm font-semibold">
              Your name
            </label>
            <input
              id="contact-name"
              type="text"
              placeholder="Alex Morgan"
              className="h-11 w-full rounded-xl border border-input bg-background px-4 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-gold focus:ring-2 focus:ring-gold/25"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="contact-email" className="text-sm font-semibold">
              Email
            </label>
            <input
              id="contact-email"
              type="email"
              placeholder="you@example.com"
              className="h-11 w-full rounded-xl border border-input bg-background px-4 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-gold focus:ring-2 focus:ring-gold/25"
            />
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="contact-subject" className="text-sm font-semibold">
            Subject
          </label>
          <input
            id="contact-subject"
            type="text"
            placeholder="Catering, collaboration, or just saying hi"
            className="h-11 w-full rounded-xl border border-input bg-background px-4 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-gold focus:ring-2 focus:ring-gold/25"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="contact-message" className="text-sm font-semibold">
            Message
          </label>
          <textarea
            id="contact-message"
            rows={5}
            placeholder="Tell us what is on your mind..."
            className="w-full resize-none rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-gold focus:ring-2 focus:ring-gold/25"
          />
        </div>

        <button
          type="button"
          className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-gold hover:text-coffee-950"
        >
          Send message
          <Send size={16} className="transition-transform group-hover:translate-x-0.5" />
        </button>
      </form>
    </div>
  );
}
