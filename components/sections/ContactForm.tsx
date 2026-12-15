"use client";

import { useState } from "react";
import { Send, CheckCircle2 } from "lucide-react";

interface FormState {
  name: string;
  phone: string;
  email: string;
  location: string;
  service: string;
  message: string;
}

export function ContactForm() {
  const [form, setForm] = useState<FormState>({
    name: "",
    phone: "",
    email: "",
    location: "",
    service: "Bulk Tool & Fastener Supply",
    message: "",
  });
  const [touched, setTouched] = useState<Partial<Record<keyof FormState, boolean>>>({});
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "done" | "error">("idle");
  const [serverError, setServerError] = useState("");

  const validateField = (field: keyof FormState, value: string): string | undefined => {
    const v = value.trim();
    if (field === "name" && v.length < 2) return "Enter your full name or company.";
    if (field === "phone" && v.replace(/\D/g, "").length < 7)
      return "Enter a valid 10-digit phone number.";
    if (field === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v))
      return "Enter a valid work email address.";
    if (field === "message" && v.length < 10)
      return "Include item list or site requirements (min 10 chars).";
    return undefined;
  };

  const handleBlur = (field: keyof FormState) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const err = validateField(field, form[field]);
    setErrors((prev) => ({ ...prev, [field]: err }));
  };

  const handleChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      const nextErr = validateField(field, value);
      setErrors((prev) => ({ ...prev, [field]: nextErr }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Partial<FormState> = {
      name: validateField("name", form.name),
      phone: validateField("phone", form.phone),
      email: validateField("email", form.email),
      message: validateField("message", form.message),
    };
    setErrors(nextErrors);
    setTouched({ name: true, phone: true, email: true, message: true });

    if (Object.values(nextErrors).some(Boolean)) return;

    setStatus("submitting");
    setServerError("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const json = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok) {
        setServerError(json.error || "Unable to submit request.");
        setStatus("error");
        return;
      }
      setStatus("done");
    } catch {
      setServerError("Network error while submitting. Please call our trade desk.");
      setStatus("error");
    }
  };

  if (status === "done") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="border border-emerald-200 bg-emerald-50 rounded-md p-8 text-center"
      >
        <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto mb-3" />
        <h3 className="font-heading font-bold text-xl text-obsidian mb-1">
          Trade Inquiry Logged
        </h3>
        <p className="text-sm text-steel-600 mb-5">
          Our Peenya dispatch desk will confirm stock availability and GST pricing within 2 hours.
        </p>
        <button
          type="button"
          onClick={() => {
            setStatus("idle");
            setForm({
              name: "",
              phone: "",
              email: "",
              location: "",
              service: "Bulk Tool & Fastener Supply",
              message: "",
            });
            setTouched({});
          }}
          className="px-4 py-2.5 rounded bg-obsidian text-white font-heading font-semibold text-sm"
        >
          Submit Another Inquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {serverError && (
        <p
          role="alert"
          className="p-3 rounded border border-red-200 bg-red-50 text-red-700 text-sm"
        >
          {serverError}
        </p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="hw-name" className="block text-sm font-semibold text-obsidian mb-1">
            Full Name / Firm *
          </label>
          <input
            id="hw-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={form.name}
            onChange={(e) => handleChange("name", e.target.value)}
            onBlur={() => handleBlur("name")}
            aria-invalid={Boolean(touched.name && errors.name)}
            aria-describedby={errors.name ? "hw-name-err" : undefined}
            className="w-full min-h-[48px] px-3.5 rounded border border-steel-200 bg-white text-base focus:outline-none focus:border-obsidian"
          />
          {touched.name && errors.name && (
            <p id="hw-name-err" className="text-xs text-red-600 mt-1">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="hw-phone" className="block text-sm font-semibold text-obsidian mb-1">
            Phone Number *
          </label>
          <input
            id="hw-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            required
            value={form.phone}
            onChange={(e) => handleChange("phone", e.target.value)}
            onBlur={() => handleBlur("phone")}
            aria-invalid={Boolean(touched.phone && errors.phone)}
            aria-describedby={errors.phone ? "hw-phone-err" : undefined}
            className="w-full min-h-[48px] px-3.5 rounded border border-steel-200 bg-white text-base focus:outline-none focus:border-obsidian"
          />
          {touched.phone && errors.phone && (
            <p id="hw-phone-err" className="text-xs text-red-600 mt-1">
              {errors.phone}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="hw-email" className="block text-sm font-semibold text-obsidian mb-1">
            Work Email *
          </label>
          <input
            id="hw-email"
            name="email"
            type="email"
            autoComplete="email"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            required
            value={form.email}
            onChange={(e) => handleChange("email", e.target.value)}
            onBlur={() => handleBlur("email")}
            aria-invalid={Boolean(touched.email && errors.email)}
            aria-describedby={errors.email ? "hw-email-err" : undefined}
            className="w-full min-h-[48px] px-3.5 rounded border border-steel-200 bg-white text-base focus:outline-none focus:border-obsidian"
          />
          {touched.email && errors.email && (
            <p id="hw-email-err" className="text-xs text-red-600 mt-1">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="hw-location" className="block text-sm font-semibold text-obsidian mb-1">
            Delivery Location
          </label>
          <input
            id="hw-location"
            name="location"
            type="text"
            value={form.location}
            onChange={(e) => handleChange("location", e.target.value)}
            placeholder="e.g. Peenya, Electronic City"
            className="w-full min-h-[48px] px-3.5 rounded border border-steel-200 bg-white text-base focus:outline-none focus:border-obsidian"
          />
        </div>
      </div>

      <div>
        <label htmlFor="hw-service" className="block text-sm font-semibold text-obsidian mb-1">
          Order Category
        </label>
        <select
          id="hw-service"
          name="service"
          value={form.service}
          onChange={(e) => handleChange("service", e.target.value)}
          className="w-full min-h-[48px] px-3.5 rounded border border-steel-200 bg-white text-base"
        >
          <option value="Bulk Tool & Fastener Supply">Bulk Tool & Fastener Supply</option>
          <option value="Electrical Switchgear & Cable Order">Electrical Switchgear & Cable Order</option>
          <option value="30-Day Trade Credit Account">30-Day Trade Credit Account</option>
          <option value="Calibration & Tool Servicing">Calibration & Tool Servicing</option>
        </select>
      </div>

      <div>
        <label htmlFor="hw-message" className="block text-sm font-semibold text-obsidian mb-1">
          BOQ / Item List *
        </label>
        <textarea
          id="hw-message"
          name="message"
          rows={4}
          required
          value={form.message}
          onChange={(e) => handleChange("message", e.target.value)}
          onBlur={() => handleBlur("message")}
          aria-invalid={Boolean(touched.message && errors.message)}
          aria-describedby={errors.message ? "hw-msg-err" : undefined}
          placeholder="List SKU numbers, quantities, or site delivery schedule..."
          className="w-full px-3.5 py-3 rounded border border-steel-200 bg-white text-base focus:outline-none focus:border-obsidian"
        />
        {touched.message && errors.message && (
          <p id="hw-msg-err" className="text-xs text-red-600 mt-1">
            {errors.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full min-h-[48px] rounded bg-ambervolt hover:bg-ambervolt-600 disabled:opacity-60 text-obsidian font-heading font-bold text-base inline-flex items-center justify-center gap-2 transition-colors"
      >
        <Send className="w-4 h-4" />
        {status === "submitting" ? "Logging RFQ..." : "Submit Trade Quote Request"}
      </button>
    </form>
  );
}
