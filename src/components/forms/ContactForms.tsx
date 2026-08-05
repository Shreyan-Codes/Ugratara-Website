"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  generalInquirySchema,
  supplierCategories,
  supplierSchema,
  type GeneralInquiryInput,
  type SupplierInput,
} from "@/lib/schemas";
import { AnalyticsEvent, track } from "@/lib/analytics";
import {
  Checkbox,
  FieldShell,
  FormError,
  Honeypot,
  SubmitButton,
  TextArea,
  TextInput,
} from "./Fields";
import { TurnstileField, turnstileClientEnabled } from "./TurnstileField";

// ---------------------------------------------------------------------------
// General inquiry
// ---------------------------------------------------------------------------

export function GeneralInquiryForm() {
  const router = useRouter();
  const [state, setState] = useState<"idle" | "sending" | "error">("idle");
  const [error, setError] = useState<string | null>(null);
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const [turnstileResetSignal, setTurnstileResetSignal] = useState(0);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<GeneralInquiryInput>({ resolver: zodResolver(generalInquirySchema), mode: "onBlur" });

  const onSubmit = async (values: GeneralInquiryInput) => {
    if (turnstileClientEnabled && !turnstileToken) {
      setState("error");
      setError("Complete the security verification before sending your message.");
      return;
    }

    setState("sending");
    setError(null);
    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          formType: "general",
          ...(turnstileToken ? { turnstileToken } : {}),
        }),
      });
      const data = (await response.json()) as { reference?: string; message?: string };
      if (!response.ok) {
        setState("error");
        setTurnstileResetSignal((current) => current + 1);
        setError(data.message ?? "We could not send your message. Please try again.");
        return;
      }
      track(AnalyticsEvent.GeneralInquirySubmitted, { subject: values.subject });
      const params = new URLSearchParams({ type: "general" });
      if (data.reference) params.set("reference", data.reference);
      router.push(`/thank-you?${params.toString()}`);
    } catch {
      setState("error");
      setTurnstileResetSignal((current) => current + 1);
      setError("Network error. Please check your connection and try again.");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="relative flex flex-col gap-6">
      <Honeypot register={register("company_website")} />
      {error && <FormError message={error} />}

      <div className="grid gap-6 sm:grid-cols-2">
        <FieldShell label="Full name" htmlFor="g-name" required error={errors.name?.message}>
          <TextInput id="g-name" autoComplete="name" invalid={!!errors.name} {...register("name")} />
        </FieldShell>
        <FieldShell label="Email" htmlFor="g-email" required error={errors.email?.message}>
          <TextInput
            id="g-email"
            type="email"
            autoComplete="email"
            invalid={!!errors.email}
            {...register("email")}
          />
        </FieldShell>
        <FieldShell label="Phone" htmlFor="g-phone" error={errors.phone?.message}>
          <TextInput id="g-phone" type="tel" autoComplete="tel" invalid={!!errors.phone} {...register("phone")} />
        </FieldShell>
        <FieldShell label="Subject" htmlFor="g-subject" required error={errors.subject?.message}>
          <TextInput id="g-subject" invalid={!!errors.subject} {...register("subject")} />
        </FieldShell>
      </div>

      <FieldShell label="Message" htmlFor="g-message" required error={errors.message?.message}>
        <TextArea id="g-message" rows={5} invalid={!!errors.message} {...register("message")} />
      </FieldShell>

      <Checkbox
        label={
          <>
            I consent to being contacted about this enquiry. See our{" "}
            <Link href="/legal/privacy" className="text-copper-soft underline underline-offset-4">
              privacy policy
            </Link>
            .
          </>
        }
        error={errors.consent?.message}
        {...register("consent")}
      />

      <TurnstileField
        action="general_inquiry"
        onTokenChange={setTurnstileToken}
        resetSignal={turnstileResetSignal}
      />

      <SubmitButton pending={state === "sending"} className="w-fit">
        Send message
      </SubmitButton>
    </form>
  );
}

// ---------------------------------------------------------------------------
// Supplier registration
// ---------------------------------------------------------------------------

export function SupplierForm() {
  const router = useRouter();
  const [state, setState] = useState<"idle" | "sending" | "error">("idle");
  const [error, setError] = useState<string | null>(null);
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const [turnstileResetSignal, setTurnstileResetSignal] = useState(0);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SupplierInput>({
    resolver: zodResolver(supplierSchema),
    mode: "onBlur",
    defaultValues: { categories: [] },
  });

  const onSubmit = async (values: SupplierInput) => {
    if (turnstileClientEnabled && !turnstileToken) {
      setState("error");
      setError("Complete the security verification before registering.");
      return;
    }

    setState("sending");
    setError(null);
    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          formType: "supplier",
          ...(turnstileToken ? { turnstileToken } : {}),
        }),
      });
      const data = (await response.json()) as { reference?: string; message?: string };
      if (!response.ok) {
        setState("error");
        setTurnstileResetSignal((current) => current + 1);
        setError(data.message ?? "We could not submit your registration. Please try again.");
        return;
      }
      track(AnalyticsEvent.SupplierRegistrationSubmitted, {
        categories: values.categories.length,
      });
      const params = new URLSearchParams({ type: "supplier" });
      if (data.reference) params.set("reference", data.reference);
      router.push(`/thank-you?${params.toString()}`);
    } catch {
      setState("error");
      setTurnstileResetSignal((current) => current + 1);
      setError("Network error. Please check your connection and try again.");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="relative flex flex-col gap-6">
      <Honeypot register={register("company_website")} />
      {error && <FormError message={error} />}

      <div className="grid gap-6 sm:grid-cols-2">
        <FieldShell
          label="Company name"
          htmlFor="s-company"
          required
          error={errors.companyName?.message}
        >
          <TextInput id="s-company" invalid={!!errors.companyName} {...register("companyName")} />
        </FieldShell>
        <FieldShell
          label="Contact person"
          htmlFor="s-contact"
          required
          error={errors.contactName?.message}
        >
          <TextInput
            id="s-contact"
            autoComplete="name"
            invalid={!!errors.contactName}
            {...register("contactName")}
          />
        </FieldShell>
        <FieldShell label="Email" htmlFor="s-email" required error={errors.email?.message}>
          <TextInput
            id="s-email"
            type="email"
            autoComplete="email"
            invalid={!!errors.email}
            {...register("email")}
          />
        </FieldShell>
        <FieldShell label="Phone" htmlFor="s-phone" required error={errors.phone?.message}>
          <TextInput id="s-phone" type="tel" invalid={!!errors.phone} {...register("phone")} />
        </FieldShell>
        <FieldShell
          label="Company / VAT registration number"
          htmlFor="s-reg"
          className="sm:col-span-2"
          error={errors.registrationNumber?.message}
        >
          <TextInput id="s-reg" invalid={!!errors.registrationNumber} {...register("registrationNumber")} />
        </FieldShell>
      </div>

      <fieldset className="flex flex-col gap-3">
        <legend className="mb-1 text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-mist">
          Supply categories <span className="text-copper">*</span>
        </legend>
        <div className="grid gap-2.5 sm:grid-cols-2">
          {supplierCategories.map((category) => (
            <label
              key={category}
              className="flex cursor-pointer items-start gap-3 border border-iron bg-ink/40 px-4 py-3 text-[0.875rem] text-bone/80 transition-colors has-[:checked]:border-copper has-[:checked]:text-bone"
            >
              <input
                type="checkbox"
                value={category}
                className="mt-0.5 h-4 w-4 shrink-0 appearance-none border border-iron transition-colors checked:border-copper checked:bg-copper"
                {...register("categories")}
              />
              {category}
            </label>
          ))}
        </div>
        {errors.categories && (
          <p role="alert" className="text-xs text-[var(--color-danger)]">
            {errors.categories.message}
          </p>
        )}
      </fieldset>

      <FieldShell
        label="Capability summary"
        htmlFor="s-capability"
        required
        hint="Capacity, plant owned, previous contracts, quality and safety certification held."
        error={errors.capability?.message}
      >
        <TextArea id="s-capability" rows={5} invalid={!!errors.capability} {...register("capability")} />
      </FieldShell>

      <Checkbox
        label={
          <>
            I confirm the information provided is accurate and consent to it being used for supplier
            prequalification. See our{" "}
            <Link href="/legal/privacy" className="text-copper-soft underline underline-offset-4">
              privacy policy
            </Link>
            .
          </>
        }
        error={errors.consent?.message}
        {...register("consent")}
      />

      <TurnstileField
        action="supplier_registration"
        onTokenChange={setTurnstileToken}
        resetSignal={turnstileResetSignal}
      />

      <SubmitButton pending={state === "sending"} className="w-fit">
        Register as a supplier
      </SubmitButton>
    </form>
  );
}
