"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { AlertCircle, Check, Send } from "lucide-react";

type FormStatus = "idle" | "loading" | "success" | "error";

interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

const FORM_ENDPOINT = "https://formspree.io/f/mvgzkyqn";
const EMPTY_FORM: ContactFormData = { name: "", email: "", message: "" };

const inputClassName =
  "w-full rounded-lg border border-border bg-background px-4 py-3 text-foreground placeholder:text-muted-foreground/70 transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 disabled:opacity-60";

const labelClassName = "mb-2 block text-sm font-medium text-foreground";

export default function ContactForm() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [formData, setFormData] = useState<ContactFormData>(EMPTY_FORM);
  const isLoading = status === "loading";

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("loading");

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        setStatus("error");
        return;
      }

      setFormData(EMPTY_FORM);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label htmlFor="contact-name" className={labelClassName}>
          Name
        </label>
        <input
          type="text"
          id="contact-name"
          name="name"
          autoComplete="name"
          required
          value={formData.name}
          onChange={handleChange}
          placeholder="Your name"
          disabled={isLoading}
          className={inputClassName}
        />
      </div>

      <div>
        <label htmlFor="contact-email" className={labelClassName}>
          Email
        </label>
        <input
          type="email"
          id="contact-email"
          name="email"
          autoComplete="email"
          required
          value={formData.email}
          onChange={handleChange}
          placeholder="your@email.com"
          disabled={isLoading}
          className={inputClassName}
        />
      </div>

      <div>
        <label htmlFor="contact-message" className={labelClassName}>
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={5}
          value={formData.message}
          onChange={handleChange}
          placeholder="Your message..."
          disabled={isLoading}
          className={`${inputClassName} resize-y`}
        />
      </div>

      <div role="status" aria-live="polite">
        {status === "success" && (
          <p className="flex items-center gap-2 rounded-lg border border-primary/30 bg-primary-soft p-3 text-sm font-medium text-foreground">
            <Check size={18} aria-hidden="true" className="shrink-0 text-primary" />
            Message sent successfully! I&apos;ll get back to you soon.
          </p>
        )}
        {status === "error" && (
          <p className="flex items-center gap-2 rounded-lg border border-red-300 bg-red-50 p-3 text-sm font-medium text-red-800">
            <AlertCircle size={18} aria-hidden="true" className="shrink-0" />
            Failed to send message. Please try again.
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isLoading ? (
          <>
            <span aria-hidden="true" className="size-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
            Sending...
          </>
        ) : (
          <>
            <Send size={18} aria-hidden="true" />
            Send Message
          </>
        )}
      </button>
    </form>
  );
}
