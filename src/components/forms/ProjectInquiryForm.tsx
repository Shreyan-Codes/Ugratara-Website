"use client";

import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ALLOWED_UPLOAD_TYPES,
  MAX_UPLOAD_BYTES,
  budgetRanges,
  contactPreferences,
  projectInquirySchema,
  projectTypes,
  requiredServices,
  startWindows,
  type ProjectInquiryInput,
} from "@/lib/schemas";
import { AnalyticsEvent, track } from "@/lib/analytics";
import { Icon } from "@/components/ui/Icon";
import {
  Checkbox,
  FieldShell,
  FormError,
  Honeypot,
  RadioGroup,
  Select,
  SubmitButton,
  TextArea,
  TextInput,
} from "./Fields";
import { TurnstileField, turnstileClientEnabled } from "./TurnstileField";

const acceptAttr = ".pdf,.jpg,.jpeg,.png,.doc,.docx,.xls,.xlsx,.zip";

export function ProjectInquiryForm() {
  const router = useRouter();
  const [submitState, setSubmitState] = useState<"idle" | "sending" | "error">("idle");
  const [formError, setFormError] = useState<string | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const [turnstileResetSignal, setTurnstileResetSignal] = useState(0);
  const fileRef = useRef<HTMLInputElement>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ProjectInquiryInput>({
    resolver: zodResolver(projectInquirySchema),
    mode: "onBlur",
    defaultValues: { contactPreference: "Email" },
  });

  const onFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    setFileError(null);
    setFileName(null);
    if (!file) return;

    if (file.size > MAX_UPLOAD_BYTES) {
      setFileError("File is larger than 10 MB. Send a download link in the description instead.");
      event.target.value = "";
      return;
    }
    if (!ALLOWED_UPLOAD_TYPES.includes(file.type as (typeof ALLOWED_UPLOAD_TYPES)[number])) {
      setFileError("Unsupported file type. Accepted: PDF, JPG, PNG, DOC(X), XLS(X) or ZIP.");
      event.target.value = "";
      return;
    }
    setFileName(file.name);
  };

  const onSubmit = async (values: ProjectInquiryInput) => {
    if (turnstileClientEnabled && !turnstileToken) {
      setSubmitState("error");
      setFormError("Complete the security verification before sending your enquiry.");
      return;
    }

    setSubmitState("sending");
    setFormError(null);

    const payload = new FormData();
    for (const [key, value] of Object.entries(values)) {
      payload.append(key, String(value));
    }
    if (turnstileToken) payload.append("turnstileToken", turnstileToken);
    const file = fileRef.current?.files?.[0];
    if (file) payload.append("attachment", file);

    try {
      const response = await fetch("/api/inquiry", { method: "POST", body: payload });
      const data = (await response.json()) as { reference?: string; message?: string };

      if (!response.ok) {
        setSubmitState("error");
        setTurnstileResetSignal((current) => current + 1);
        setFormError(
          data.message ??
            "We could not send your enquiry. Please try again, or email us directly.",
        );
        track(AnalyticsEvent.FormValidationFailed, { form: "project_inquiry", status: response.status });
        return;
      }

      track(AnalyticsEvent.ProjectInquirySubmitted, {
        project_type: values.projectType,
        service: values.requiredService,
        budget: values.budgetRange,
      });
      const params = new URLSearchParams({ type: "project" });
      if (data.reference) params.set("reference", data.reference);
      router.push(`/thank-you?${params.toString()}`);
    } catch {
      setSubmitState("error");
      setTurnstileResetSignal((current) => current + 1);
      setFormError("Network error. Please check your connection and try again.");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="relative flex flex-col gap-8">
      <Honeypot register={register("company_website")} />

      {formError && <FormError message={formError} />}

      {/* --- About you --- */}
      <fieldset className="flex flex-col gap-6">
        <legend className="mb-2 flex items-center gap-3 text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-copper">
          <span className="h-px w-6 bg-copper/60" aria-hidden="true" />
          About you
        </legend>

        <div className="grid gap-6 sm:grid-cols-2">
          <FieldShell label="Full name" htmlFor="name" required error={errors.name?.message}>
            <TextInput
              id="name"
              autoComplete="name"
              invalid={!!errors.name}
              aria-describedby={errors.name ? "name-error" : undefined}
              {...register("name")}
            />
          </FieldShell>

          <FieldShell
            label="Organisation"
            htmlFor="organisation"
            required
            error={errors.organisation?.message}
          >
            <TextInput
              id="organisation"
              autoComplete="organization"
              invalid={!!errors.organisation}
              aria-describedby={errors.organisation ? "organisation-error" : undefined}
              {...register("organisation")}
            />
          </FieldShell>

          <FieldShell label="Job title" htmlFor="jobTitle" error={errors.jobTitle?.message}>
            <TextInput
              id="jobTitle"
              autoComplete="organization-title"
              invalid={!!errors.jobTitle}
              {...register("jobTitle")}
            />
          </FieldShell>

          <FieldShell label="Email" htmlFor="email" required error={errors.email?.message}>
            <TextInput
              id="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              invalid={!!errors.email}
              aria-describedby={errors.email ? "email-error" : undefined}
              {...register("email")}
            />
          </FieldShell>

          <FieldShell label="Phone" htmlFor="phone" required error={errors.phone?.message}>
            <TextInput
              id="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="+977 …"
              invalid={!!errors.phone}
              aria-describedby={errors.phone ? "phone-error" : undefined}
              {...register("phone")}
            />
          </FieldShell>
        </div>
      </fieldset>

      {/* --- About the project --- */}
      <fieldset className="flex flex-col gap-6 border-t border-iron pt-8">
        <legend className="mb-2 flex items-center gap-3 text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-copper">
          <span className="h-px w-6 bg-copper/60" aria-hidden="true" />
          About the project
        </legend>

        <div className="grid gap-6 sm:grid-cols-2">
          <FieldShell
            label="Project type"
            htmlFor="projectType"
            required
            error={errors.projectType?.message}
          >
            <Select
              id="projectType"
              options={projectTypes}
              invalid={!!errors.projectType}
              {...register("projectType")}
            />
          </FieldShell>

          <FieldShell
            label="Project location"
            htmlFor="projectLocation"
            required
            hint="District or municipality is enough at this stage."
            error={errors.projectLocation?.message}
          >
            <TextInput
              id="projectLocation"
              invalid={!!errors.projectLocation}
              {...register("projectLocation")}
            />
          </FieldShell>

          <FieldShell
            label="Estimated budget range"
            htmlFor="budgetRange"
            required
            error={errors.budgetRange?.message}
          >
            <Select
              id="budgetRange"
              options={budgetRanges}
              invalid={!!errors.budgetRange}
              {...register("budgetRange")}
            />
          </FieldShell>

          <FieldShell
            label="Expected start"
            htmlFor="expectedStart"
            required
            error={errors.expectedStart?.message}
          >
            <Select
              id="expectedStart"
              options={startWindows}
              invalid={!!errors.expectedStart}
              {...register("expectedStart")}
            />
          </FieldShell>

          <FieldShell
            label="Required service"
            htmlFor="requiredService"
            required
            className="sm:col-span-2"
            error={errors.requiredService?.message}
          >
            <Select
              id="requiredService"
              options={requiredServices}
              invalid={!!errors.requiredService}
              {...register("requiredService")}
            />
          </FieldShell>
        </div>

        <FieldShell
          label="Brief project description"
          htmlFor="description"
          required
          hint="Scope, current stage, known constraints, and what you need from us."
          error={errors.description?.message}
        >
          <TextArea
            id="description"
            invalid={!!errors.description}
            aria-describedby={
              errors.description ? "description-error description-hint" : "description-hint"
            }
            {...register("description")}
          />
        </FieldShell>

        {/* --- Attachment --- */}
        <div className="flex flex-col gap-2">
          <span className="text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-mist">
            Attachment reference{" "}
            <span className="text-[0.625rem] font-normal normal-case tracking-normal text-concrete">
              optional
            </span>
          </span>
          <p id="attachment-hint" className="text-xs leading-relaxed text-concrete">
            This build records the selected file's name, type and size only; it does not retain or
            deliver the file contents. Put a secure download link in the description instead. One
            metadata reference, up to 10 MB: PDF, JPG, PNG, DOC(X), XLS(X) or ZIP.
          </p>

          <label
            htmlFor="attachment"
            className="group flex cursor-pointer items-center gap-4 border border-dashed border-iron bg-ink/40 px-5 py-5 transition-colors hover:border-copper/50"
          >
            <Icon name="download" size={20} className="rotate-180 text-copper" />
            <span className="flex flex-col">
              <span className="text-[0.9375rem] text-bone">
                {fileName ?? "Choose a file for metadata reference"}
              </span>
              <span className="text-xs text-concrete">
                {fileName ? "Click to replace" : "No file selected"}
              </span>
            </span>
            <input
              ref={fileRef}
              id="attachment"
              name="attachment"
              type="file"
              accept={acceptAttr}
              aria-describedby="attachment-hint"
              onChange={onFileChange}
              className="sr-only"
            />
          </label>

          {fileError && (
            <p role="alert" className="flex items-start gap-2 text-xs text-[var(--color-danger)]">
              <Icon name="alert" size={14} className="mt-0.5 shrink-0" />
              {fileError}
            </p>
          )}
        </div>
      </fieldset>

      {/* --- Consent --- */}
      <fieldset className="flex flex-col gap-6 border-t border-iron pt-8">
        <legend className="mb-2 flex items-center gap-3 text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-copper">
          <span className="h-px w-6 bg-copper/60" aria-hidden="true" />
          How we respond
        </legend>

        <RadioGroup
          legend="Preferred contact method"
          name="contactPreference"
          options={contactPreferences}
          register={register("contactPreference")}
          error={errors.contactPreference?.message}
        />

        <Checkbox
          label={
            <>
              I consent to Ugratara Infrastructure storing these details and contacting me about
              this enquiry. See our{" "}
              <Link href="/legal/privacy" className="text-copper-soft underline underline-offset-4">
                privacy policy
              </Link>
              .
            </>
          }
          error={errors.consent?.message}
          {...register("consent")}
        />
      </fieldset>

      <TurnstileField
        action="project_inquiry"
        onTokenChange={setTurnstileToken}
        resetSignal={turnstileResetSignal}
      />

      <div className="flex flex-wrap items-center gap-6 border-t border-iron pt-8">
        <SubmitButton pending={submitState === "sending"}>Submit project enquiry</SubmitButton>
        <p className="text-xs leading-relaxed text-concrete">
          We respond to project enquiries within two working days.
        </p>
      </div>
    </form>
  );
}
