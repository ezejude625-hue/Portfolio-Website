import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import Button from "./Button";
import Icon from "./Icon";
import { site } from "../data/site";

// Public, client-side EmailJS identifiers (carried over from the previous site).
// Override with VITE_EMAILJS_* env vars if you rotate them.
const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
  throw new Error("EmailJS environment variables are missing.");
}

const fieldCls =
  "w-full rounded bg-surface border border-outline text-on-surface placeholder:text-on-surface-variant/60 font-body text-body-md px-gutter-md py-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary";

export default function ContactForm() {
  const formRef = useRef(null);
  const timeRef = useRef(null);
  const [status, setStatus] = useState("idle"); // idle | sending | success | error

  async function handleSubmit(e) {
    e.preventDefault();
    const form = formRef.current;

    // Bots fill the hidden honeypot; humans never see it.
    if (form.elements.company.value) {
      form.reset();
      setStatus("success");
      return;
    }

    timeRef.current.value = new Date().toLocaleString("en-GB", {
      dateStyle: "medium",
      timeStyle: "short",
    });
    setStatus("sending");

    try {
      await emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, form, { publicKey: PUBLIC_KEY });
      form.reset();
      setStatus("success");
      setTimeout(() => setStatus((s) => (s === "success" ? "idle" : s)), 6000);
    } catch (err) {
      console.error("EmailJS error:", err);
      setStatus("error");
    }
  }

  const sending = status === "sending";

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      className="lg:col-span-7 rounded-lg bg-surface-container border border-outline-variant p-gutter-lg sm:p-gutter-xl flex flex-col gap-gutter-lg"
    >
      <input type="hidden" name="time" ref={timeRef} />
      {/* Honeypot */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Company
          <input type="text" name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <label className="flex flex-col gap-gutter-xs">
        <span className="font-body text-label-lg text-on-surface">Full Name</span>
        <input
          type="text"
          name="fullname"
          required
          autoComplete="name"
          placeholder="Enter your full name"
          className={fieldCls}
        />
      </label>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
        <label className="flex flex-col gap-gutter-xs">
          <span className="font-body text-label-lg text-on-surface">E-mail Address</span>
          <div className="relative flex items-center">
            <Icon
              name="mail"
              className="text-title-md text-on-surface-variant absolute left-3 pointer-events-none"
            />
            <input
              type="email"
              name="email"
              required
              inputMode="email"
              autoComplete="email"
              placeholder="you@example.com"
              className={`${fieldCls} !pl-10`}
            />
          </div>
        </label>

        <label className="flex flex-col gap-gutter-xs">
          <span className="font-body text-label-lg text-on-surface">Phone Number</span>
          <input
            type="tel"
            name="phone"
            required
            inputMode="tel"
            autoComplete="tel"
            placeholder="+234 904 048 5625"
            className={fieldCls}
          />
        </label>
      </div>

      <label className="flex flex-col gap-gutter-xs">
        <span className="font-body text-label-lg text-on-surface">Your Message</span>
        <textarea
          name="message"
          rows={4}
          required
          placeholder="Tell me about your project, timeline, or goals..."
          className={`${fieldCls} resize-y`}
        />
      </label>

      <div className="flex flex-col gap-gutter-sm">
        <Button
          type="submit"
          icon="send"
          disabled={sending}
          className="w-full !py-3.5 disabled:opacity-70 disabled:cursor-not-allowed"
        >
          {sending ? "Sending…" : "Send Message"}
        </Button>

        <div aria-live="polite">
          {status === "success" && (
            <div
              role="status"
              className="rounded bg-secondary-container border border-secondary px-gutter-md py-3 flex items-center gap-gutter-sm text-on-secondary-container"
            >
              <Icon name="check_circle" className="text-primary text-title-md" />
              <span className="font-body text-body-md">Message sent! I&rsquo;ll be in touch soon.</span>
            </div>
          )}
          {status === "error" && (
            <div
              role="alert"
              className="rounded bg-surface border border-error px-gutter-md py-3 flex items-start gap-gutter-sm text-on-surface"
            >
              <Icon name="error" className="text-error text-title-md mt-0.5" />
              <span className="font-body text-body-md">
                Sorry, that didn&rsquo;t go through. Please try again, or email me directly at{" "}
                <a className="text-primary underline" href={`mailto:${site.email}`}>
                  {site.email}
                </a>
                .
              </span>
            </div>
          )}
        </div>
      </div>
    </form>
  );
}
