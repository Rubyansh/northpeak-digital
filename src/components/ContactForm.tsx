"use client";

import { useState } from "react";
import {
  validateField,
  validateForm,
  isFormValid,
  type FormValues,
  type FormErrors,
} from "@/lib/validation";

export default function ContactForm() {
  const [values, setValues] = useState<FormValues>({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    const key = name as keyof FormValues;
    setValues((prev) => ({ ...prev, [key]: value }));

    // Validate on change if field has been touched
    if (touched[key]) {
      const error = validateField(key, value);
      setErrors((prev) => ({ ...prev, [key]: error }));
    }
  };

  const handleBlur = (
    e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    const key = name as keyof FormValues;
    setTouched((prev) => ({ ...prev, [key]: true }));

    const error = validateField(key, value);
    setErrors((prev) => ({ ...prev, [key]: error }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const validationErrors = validateForm(values);
    setErrors(validationErrors);
    setTouched({ name: true, email: true, message: true });

    if (!isFormValid(validationErrors)) return;

    setStatus("sending");

    // Simulate form submission
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setStatus("success");
      setValues({ name: "", email: "", message: "" });
      setTouched({});
      setErrors({});

      // Reset success message after 5 seconds
      setTimeout(() => setStatus("idle"), 5000);
    } catch {
      setStatus("error");
    }
  };

  const inputClasses = (fieldName: keyof FormValues) =>
    `w-full rounded-lg border px-4 py-3 text-sm transition-all duration-200 bg-alpine-900/60 text-snow placeholder:text-mist/50 focus:outline-none focus:ring-2 ${
      errors[fieldName] && touched[fieldName]
        ? "border-red-500/60 focus:ring-red-500/30"
        : "border-alpine-600/60 focus:ring-glacial/30 focus:border-glacial/50"
    }`;

  return (
    <section id="contact" className="section-padding" aria-label="Contact us">
      <div className="container-main">
        <div className="max-w-2xl mx-auto">
          {/* Section header */}
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-snow mb-4">
              Let&apos;s{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-glacial to-glacial/70">
                Talk
              </span>
            </h2>
            <p className="text-mist text-lg">
              Ready to start your next project? Drop us a message and
              we&apos;ll get back to you within 24 hours.
            </p>
          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-xl border border-alpine-700/40 bg-alpine-900/30 p-6 md:p-8"
            aria-label="Contact form"
          >
            {/* Name */}
            <div className="mb-5">
              <label
                htmlFor="name"
                className="block text-sm font-medium text-snow mb-1.5"
              >
                Full Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={values.name}
                onChange={handleChange}
                onBlur={handleBlur}
                className={inputClasses("name")}
                placeholder="Jane Doe"
                aria-required="true"
                aria-invalid={!!(errors.name && touched.name)}
                aria-describedby={errors.name ? "name-error" : undefined}
              />
              {errors.name && touched.name && (
                <p id="name-error" className="mt-1 text-xs text-red-400" role="alert">
                  {errors.name}
                </p>
              )}
            </div>

            {/* Email */}
            <div className="mb-5">
              <label
                htmlFor="email"
                className="block text-sm font-medium text-snow mb-1.5"
              >
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={values.email}
                onChange={handleChange}
                onBlur={handleBlur}
                className={inputClasses("email")}
                placeholder="jane@company.com"
                aria-required="true"
                aria-invalid={!!(errors.email && touched.email)}
                aria-describedby={errors.email ? "email-error" : undefined}
              />
              {errors.email && touched.email && (
                <p id="email-error" className="mt-1 text-xs text-red-400" role="alert">
                  {errors.email}
                </p>
              )}
            </div>

            {/* Message */}
            <div className="mb-6">
              <label
                htmlFor="message"
                className="block text-sm font-medium text-snow mb-1.5"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                value={values.message}
                onChange={handleChange}
                onBlur={handleBlur}
                className={`${inputClasses("message")} resize-y min-h-[100px]`}
                placeholder="Tell us about your project..."
                aria-required="true"
                aria-invalid={!!(errors.message && touched.message)}
                aria-describedby={errors.message ? "message-error" : undefined}
              />
              {errors.message && touched.message && (
                <p id="message-error" className="mt-1 text-xs text-red-400" role="alert">
                  {errors.message}
                </p>
              )}
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={status === "sending"}
              className="w-full rounded-lg bg-glacial text-alpine-950 px-6 py-3.5 font-semibold text-base hover:bg-glacial-dark transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed glow-teal"
            >
              {status === "sending" ? (
                <span className="inline-flex items-center gap-2">
                  <svg
                    className="animate-spin h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                    />
                  </svg>
                  Sending...
                </span>
              ) : (
                "Send Message"
              )}
            </button>

            {/* Success/error messages */}
            {status === "success" && (
              <div
                className="mt-4 rounded-lg bg-glacial/10 border border-glacial/30 p-3 text-sm text-glacial text-center"
                role="status"
              >
                ✓ Message sent successfully! We&apos;ll be in touch soon.
              </div>
            )}
            {status === "error" && (
              <div
                className="mt-4 rounded-lg bg-red-500/10 border border-red-500/30 p-3 text-sm text-red-400 text-center"
                role="alert"
              >
                Something went wrong. Please try again.
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
