"use client";

import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ALLOWED_UPLOAD_TYPES,
  MAX_UPLOAD_BYTES,
  careerApplicationSchema,
  type CareerApplicationInput,
} from "@/lib/schemas";
import { AnalyticsEvent, track } from "@/lib/analytics";
import { Icon } from "@/components/ui/Icon";
import {
  Checkbox,
  FieldShell,
  FormError,
  Honeypot,
  Select,
  SubmitButton,
  TextArea,
  TextInput,
} from "./Fields";
import { TurnstileField, turnstileClientEnabled } from "./TurnstileField";

export function CareerApplicationForm({
  positions,
  defaultPosition,
}: {
  positions: string[];
  defaultPosition?: string;
}) {
  const router = useRouter();
  const [state, setState] = useState<"idle" | "sending" | "error">("idle");
  const [error, setError] = useState<string | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const [turnstileResetSignal, setTurnstileResetSignal] = useState(0);
  const fileRef = useRef<HTMLInputElement>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CareerApplicationInput>({
    resolver: zodResolver(careerApplicationSchema),
    mode: "onBlur",
    defaultValues: { position: defaultPosition ?? "" },
  });

  const onFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    setFileError(null);
    setFileName(null);
    if (!file) return;
    if (file.size > MAX_UPLOAD_BYTES) {
      setFileError("File is larger than 10 MB.");
      event.target.value = "";
      return;
    }
    if (!ALLOWED_UPLOAD_TYPES.includes(file.type as (typeof ALLOWED_UPLOAD_TYPES)[number])) {
      setFileError("Unsupported file type. Please upload a PDF or Word document.");
      event.target.value = "";
      return;
    }
    setFileName(file.name);
  };

  const onSubmit = async (values: CareerApplicationInput) => {
    if (turnstileClientEnabled && !turnstileToken) {
      setState("error");
      setError("Complete the security verification before submitting your application.");
      return;
    }

    setState("sending");
    setError(null);

    const payload = new FormData();
    for (const [key, value] of Object.entries(values)) payload.append(key, String(value));
    if (turnstileToken) payload.append("turnstileToken", turnstileToken);
    const file = fileRef.current?.files?.[0];
    if (file) payload.append("cv", file);

    try {
      const response = await fetch("/api/careers", { method: "POST", body: payload });
      const data = (await response.json()) as { reference?: string; message?: string };
      if (!response.ok) {
        setState("error");
        setTurnstileResetSignal((current) => current + 1);
        setError(data.message ?? "We could not submit your application. Please try again.");
        return;
      }
      track(AnalyticsEvent.CareerApplicationSubmitted, { position: values.position });
      const params = new URLSearchParams({ type: "career" });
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
        <FieldShell label="Full name" htmlFor="c-name" required error={errors.name?.message}>
          <TextInput id="c-name" autoComplete="name" invalid={!!errors.name} {...register("name")} />
        </FieldShell>
        <FieldShell label="Email" htmlFor="c-email" required error={errors.email?.message}>
          <TextInput
            id="c-email"
            type="email"
            autoComplete="email"
            invalid={!!errors.email}
            {...register("email")}
          />
        </FieldShell>
        <FieldShell label="Phone" htmlFor="c-phone" required error={errors.phone?.message}>
          <TextInput id="c-phone" type="tel" autoComplete="tel" invalid={!!errors.phone} {...register("phone")} />
        </FieldShell>
        <FieldShell label="Position" htmlFor="c-position" required error={errors.position?.message}>
          <Select
            id="c-position"
            options={[...positions, "General application"]}
            invalid={!!errors.position}
            {...register("position")}
          />
        </FieldShell>
        <FieldShell
          label="Years of experience"
          htmlFor="c-experience"
          required
          error={errors.experienceYears?.message}
        >
          <TextInput
            id="c-experience"
            inputMode="numeric"
            invalid={!!errors.experienceYears}
            {...register("experienceYears")}
          />
        </FieldShell>
        <FieldShell
          label="Highest qualification"
          htmlFor="c-qualification"
          required
          error={errors.qualification?.message}
        >
          <TextInput
            id="c-qualification"
            invalid={!!errors.qualification}
            {...register("qualification")}
          />
        </FieldShell>
      </div>

      <FieldShell
        label="Covering note"
        htmlFor="c-message"
        required
        hint="Briefly: the projects you have worked on and what you want to work on next."
        error={errors.message?.message}
      >
        <TextArea id="c-message" rows={5} invalid={!!errors.message} {...register("message")} />
      </FieldShell>

      <div className="flex flex-col gap-2">
        <span className="text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-mist">
          CV metadata reference{" "}
          <span className="text-[0.625rem] font-normal normal-case tracking-normal text-concrete">
            optional
          </span>
        </span>
        <label
          htmlFor="cv"
          className="flex cursor-pointer items-center gap-4 border border-dashed border-iron bg-ink/40 px-5 py-5 transition-colors hover:border-copper/50"
        >
          <Icon name="download" size={20} className="rotate-180 text-copper" />
          <span className="flex flex-col">
            <span className="text-[0.9375rem] text-bone">{fileName ?? "Choose a CV for metadata reference"}</span>
            <span className="text-xs leading-relaxed text-concrete">
              File contents are not retained in this build. Include a secure CV link in your covering note. PDF or Word metadata, up to 10 MB.
            </span>
          </span>
          <input
            ref={fileRef}
            id="cv"
            name="cv"
            type="file"
            accept=".pdf,.doc,.docx"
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

      <Checkbox
        label={
          <>
            I consent to Ugratara Infrastructure storing and processing my application data for
            recruitment purposes. See our{" "}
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
        action="career_application"
        onTokenChange={setTurnstileToken}
        resetSignal={turnstileResetSignal}
      />

      <SubmitButton pending={state === "sending"} className="w-fit">
        Submit application
      </SubmitButton>
    </form>
  );
}
