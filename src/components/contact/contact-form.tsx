"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { contactReasons } from "@/data/contact";

type ContactFormValues = {
  name: string;
  email: string;
  phone?: string;
  reason: string;
  message: string;
};

export function ContactForm({}: { defaultProduct?: string }) {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    defaultValues: {
      reason: contactReasons[0],
    },
  });

  const onSubmit = async (values: ContactFormValues) => {
    try {
      setStatus("idle");
      await new Promise((resolve) => setTimeout(resolve, 1200));
      console.info("Contact submission", values);
      setStatus("success");
      reset({
        ...values,
        name: "",
        email: "",
        phone: "",
        message: "",
      });
    } catch {
      setStatus("error");
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-5 rounded-3xl border border-white/5 bg-surface p-5 shadow-[0_15px_50px_rgba(0,0,0,0.35)] sm:space-y-6 sm:p-6 md:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Your name" error={errors.name?.message}>
          <input
            {...register("name", { required: "Name is required." })}
            className="input"
            placeholder="Full name"
          />
        </Field>
        <Field label="Email address" error={errors.email?.message}>
          <input
            {...register("email", {
              required: "Email is required.",
              pattern: {
                value: /\S+@\S+\.\S+/,
                message: "Enter a valid email.",
              },
            })}
            className="input"
            placeholder="you@email.com"
            type="email"
          />
        </Field>
      </div>
      <Field label="Phone number (optional)" error={errors.phone?.message}>
        <input
          {...register("phone")}
          className="input"
          placeholder="+XX XXX XXX XXXX"
          type="tel"
        />
      </Field>
      <Field label="What can we help you with?" error={errors.reason?.message}>
        <select {...register("reason")} className="input">
          {contactReasons.map((reason) => (
            <option key={reason} value={reason}>
              {reason}
            </option>
          ))}
        </select>
      </Field>
      <Field
        label="Tell us a little about what you have in mind"
        error={errors.message?.message}
      >
        <textarea
          {...register("message", {
            required: "Please let us know a few details.",
            minLength: { value: 20, message: "Add a little more context." },
          })}
          className="input min-h-[140px]"
          placeholder="For example: preferred dates, approximate number of guests, or caviars you’re considering."
        />
      </Field>
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded-full border border-accent-gold/60 bg-accent-gold/10 px-6 py-3 text-sm font-semibold text-text transition hover:bg-accent-gold hover:text-background disabled:opacity-60"
      >
        {isSubmitting ? "Sending…" : "Send enquiry"}
      </button>
      {status === "success" && (
        <p className="text-sm text-accent-gold">
          Thank you. We’ve received your message and will reply as soon as possible.
        </p>
      )}
      {status === "error" && (
        <p className="text-sm text-red-400">
          Something went wrong. Please try again or contact us directly via email.
        </p>
      )}
    </form>
  );
}

type FieldProps = {
  label: string;
  children: React.ReactNode;
  description?: string;
  error?: string;
};

function Field({ label, children, description, error }: FieldProps) {
  return (
    <label className="block text-text">
      <span className="text-xs font-semibold uppercase tracking-wide text-text">
        {label}
      </span>
      {description && (
        <p className="text-xs text-text-muted">{description}</p>
      )}
      <div className="mt-2">{children}</div>
      {error && <p className="mt-1 text-xs text-red-400">{error}</p>}
    </label>
  );
}
