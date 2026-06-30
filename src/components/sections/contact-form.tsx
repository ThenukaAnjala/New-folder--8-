"use client";

import { type FormEvent, useState } from "react";

import { Send } from "lucide-react";

import {
  initialContactValues,
  type ContactErrors,
  type ContactField,
  type ContactValues,
  validateContact,
} from "@/lib/contact";

type FormStatus = "idle" | "submitting" | "ready";

const fields: ReadonlyArray<{
  readonly id: ContactField;
  readonly label: string;
  readonly type: "text" | "email";
}> = [
  { id: "name", label: "Name", type: "text" },
  { id: "email", label: "Email", type: "email" },
  { id: "subject", label: "Subject", type: "text" },
];

export function ContactForm() {
  const [values, setValues] = useState<ContactValues>(initialContactValues);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<FormStatus>("idle");

  const updateValue = (field: ContactField, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setStatus("idle");
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validateContact(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;
    setStatus("submitting");
    window.setTimeout(() => setStatus("ready"), 500);
  };

  return (
    <form className="contact-form" noValidate onSubmit={submit}>
      {Object.keys(errors).length ? (
        <div className="form-summary" role="alert">
          Please correct the highlighted fields.
        </div>
      ) : null}
      <div className="grid gap-5 sm:grid-cols-2">
        {fields.map((field) => (
          <label className="field" htmlFor={field.id} key={field.id}>
            <span>{field.label}</span>
            <input
              aria-describedby={errors[field.id] ? `${field.id}-error` : undefined}
              aria-invalid={Boolean(errors[field.id])}
              id={field.id}
              onChange={(event) => updateValue(field.id, event.target.value)}
              type={field.type}
              value={values[field.id]}
            />
            {errors[field.id] ? <small id={`${field.id}-error`}>{errors[field.id]}</small> : null}
          </label>
        ))}
      </div>
      <label className="field mt-5" htmlFor="message">
        <span>Message</span>
        <textarea
          aria-describedby={errors.message ? "message-error" : undefined}
          aria-invalid={Boolean(errors.message)}
          id="message"
          onChange={(event) => updateValue("message", event.target.value)}
          rows={5}
          value={values.message}
        />
        {errors.message ? <small id="message-error">{errors.message}</small> : null}
      </label>
      <div className="mt-6 flex flex-wrap items-center gap-4">
        <button className="button button-primary" disabled={status === "submitting"} type="submit">
          <Send aria-hidden="true" size={17} />
          {status === "submitting" ? "Checking message…" : "Prepare message"}
        </button>
        <p aria-live="polite" className="max-w-md text-sm leading-6 text-[var(--muted)]">
          {status === "ready"
            ? "Your message is validated. A sending service is not connected yet—please email Thenuka directly to send it."
            : "Messages are validated here; a sending service can be connected later."}
        </p>
      </div>
    </form>
  );
}
