"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { Check, ChevronDown, Send } from "lucide-react";
import { services } from "@/lib/services";
import {
  budgetOptions,
  fieldErrorsFromZod,
  inquirySchema,
  timelineOptions,
  type InquiryFieldErrors,
} from "@/lib/inquiry";
import { Spark } from "./brand";
import { Reveal } from "./reveal";

type Status = "ready" | "sending" | "received" | "failed";

const emptyForm = {
  name: "",
  email: "",
  company: "",
  service: "",
  budget: "",
  timeline: "",
  description: "",
  website: "",
};

export function Contact() {
  const [status, setStatus] = useState<Status>("ready");
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState<InquiryFieldErrors>({});
  const [formError, setFormError] = useState("");
  const firstErrorRef = useRef<string | null>(null);

  // "Start a similar project" / service CTAs preselect and prefill here.
  useEffect(() => {
    const handler = (e: Event) => {
      const detail = (e as CustomEvent<{ service?: string; message?: string }>)
        .detail;
      setStatus((s) => (s === "received" ? "ready" : s));
      setForm((f) => ({
        ...f,
        service: detail?.service ?? f.service,
        description: detail?.message
          ? f.description.startsWith(detail.message)
            ? f.description
            : detail.message + f.description
          : f.description,
      }));
    };
    window.addEventListener("zenvayr:prefill", handler);
    return () => window.removeEventListener("zenvayr:prefill", handler);
  }, []);

  function update(field: keyof typeof emptyForm, value: string) {
    setForm((f) => ({ ...f, [field]: value }));
    setErrors((e) => ({ ...e, [field]: undefined }));
  }

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    setFormError("");

    const parsed = inquirySchema.safeParse(form);
    if (!parsed.success) {
      const fieldErrors = fieldErrorsFromZod(parsed.error);
      setErrors(fieldErrors);
      firstErrorRef.current = Object.keys(fieldErrors)[0] ?? null;
      if (firstErrorRef.current) {
        document
          .getElementById(`field-${firstErrorRef.current}`)
          ?.focus();
      }
      return;
    }
    setErrors({});
    setStatus("sending");
    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const data = (await response.json().catch(() => ({}))) as {
        received?: boolean;
        error?: string;
        fieldErrors?: InquiryFieldErrors;
      };
      if (response.status !== 201 || !data.received) {
        if (data.fieldErrors) setErrors(data.fieldErrors);
        setFormError(
          data.error ??
            "We couldn't save your inquiry. Check your details and try again.",
        );
        setStatus("failed");
        return;
      }
      setStatus("received");
      setForm(emptyForm);
    } catch {
      setFormError(
        "We couldn't reach the server, so your inquiry was not saved. Check your connection and try again.",
      );
      setStatus("failed");
    }
  }

  const fieldProps = (field: keyof typeof emptyForm) => ({
    id: `field-${field}`,
    name: field,
    value: form[field],
    onChange: (
      e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
    ) => update(field, e.target.value),
    "aria-invalid": errors[field as keyof InquiryFieldErrors]
      ? true
      : undefined,
    "aria-describedby": errors[field as keyof InquiryFieldErrors]
      ? `error-${field}`
      : undefined,
  });

  const errorText = (field: keyof InquiryFieldErrors) =>
    errors[field] ? (
      <span className="field-error" id={`error-${field}`} role="alert">
        {errors[field]}
      </span>
    ) : null;

  return (
    <section className="contact" id="contact" aria-labelledby="contact-heading">
      <div className="wrap split">
        <Reveal>
          <div className="eyebrow">
            <Spark />
            Start a project
          </div>
          <h2 id="contact-heading">What do you want to build?</h2>
          <p className="contact-lede">
            Tell us about your idea, goals and timeline. We&rsquo;ll reply to
            your email with honest next steps.
          </p>
        </Reveal>

        {status === "received" ? (
          <div className="success" role="status">
            <Check size={38} aria-hidden="true" />
            <h3>Inquiry received</h3>
            <p>
              Thanks for sharing your project with ZENVAYR. We&rsquo;ll use
              your email to follow up.
            </p>
            <button
              type="button"
              className="pill white"
              onClick={() => setStatus("ready")}
            >
              Send another inquiry
            </button>
          </div>
        ) : (
          <form onSubmit={submit} noValidate>
            <label>
              Full name
              <input
                {...fieldProps("name")}
                autoComplete="name"
                placeholder="Full name"
                maxLength={100}
                required
              />
              {errorText("name")}
            </label>
            <label>
              Email address
              <input
                {...fieldProps("email")}
                autoComplete="email"
                type="email"
                placeholder="you@company.com"
                maxLength={254}
                required
              />
              {errorText("email")}
            </label>
            <label>
              <span>
                Company name <span className="optional">(optional)</span>
              </span>
              <input
                {...fieldProps("company")}
                autoComplete="organization"
                placeholder="Company"
                maxLength={120}
              />
              {errorText("company")}
            </label>
            <label>
              Required service
              <span className="select">
                <select {...fieldProps("service")} required>
                  <option value="" disabled>
                    Select a service
                  </option>
                  {services.map((s) => (
                    <option key={s.id} value={s.name}>
                      {s.name}
                    </option>
                  ))}
                  <option value="Other">Other</option>
                </select>
                <ChevronDown size={18} aria-hidden="true" />
              </span>
              {errorText("service")}
            </label>
            <label>
              Estimated budget
              <span className="select">
                <select {...fieldProps("budget")} required>
                  <option value="" disabled>
                    Select a budget
                  </option>
                  {budgetOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                <ChevronDown size={18} aria-hidden="true" />
              </span>
              {errorText("budget")}
            </label>
            <label>
              Project timeline
              <span className="select">
                <select {...fieldProps("timeline")} required>
                  <option value="" disabled>
                    Select a timeline
                  </option>
                  {timelineOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                <ChevronDown size={18} aria-hidden="true" />
              </span>
              {errorText("timeline")}
            </label>
            <label className="full">
              Project description
              <textarea
                {...fieldProps("description")}
                maxLength={3000}
                rows={4}
                placeholder="Tell us about your idea, goals and timeline."
                required
              />
              {errorText("description")}
            </label>
            {/* Honeypot — hidden from people, filled by simple bots. */}
            <input
              className="honeypot"
              tabIndex={-1}
              name="website"
              autoComplete="off"
              aria-hidden="true"
              value={form.website}
              onChange={(e) => update("website", e.target.value)}
            />
            {status === "failed" && formError && (
              <p className="full error" role="alert">
                {formError}
              </p>
            )}
            <button
              type="submit"
              className="pill blue full"
              disabled={status === "sending"}
              aria-live="polite"
            >
              {status === "sending" ? (
                "Sending…"
              ) : (
                <>
                  Send inquiry
                  <Send size={17} aria-hidden="true" />
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
