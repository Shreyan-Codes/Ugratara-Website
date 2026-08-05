"use client";

import { forwardRef, useId } from "react";
import { cn } from "@/lib/utils";
import { Icon } from "@/components/ui/Icon";

/**
 * Accessible form primitives.
 *
 * Every control has a real <label>, errors are announced through
 * `aria-describedby` + `role="alert"`, and invalid state is exposed with
 * `aria-invalid` rather than colour alone.
 */

interface FieldShellProps {
  label: string;
  htmlFor: string;
  error?: string;
  hint?: string;
  required?: boolean;
  className?: string;
  children: React.ReactNode;
}

export function FieldShell({
  label,
  htmlFor,
  error,
  hint,
  required,
  className,
  children,
}: FieldShellProps) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <label
        htmlFor={htmlFor}
        className="flex items-baseline gap-2 text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-mist"
      >
        {label}
        {required ? (
          <span className="text-copper" aria-hidden="true">
            *
          </span>
        ) : (
          <span className="text-[0.625rem] font-normal normal-case tracking-normal text-concrete">
            optional
          </span>
        )}
      </label>

      {hint && (
        <p id={`${htmlFor}-hint`} className="text-xs leading-relaxed text-concrete">
          {hint}
        </p>
      )}

      {children}

      {error && (
        <p
          id={`${htmlFor}-error`}
          role="alert"
          className="flex items-start gap-2 text-xs leading-relaxed text-[var(--color-danger)]"
        >
          <Icon name="alert" size={14} className="mt-0.5 shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
}

const controlClasses =
  "w-full border bg-ink/40 px-4 py-3.5 text-[0.9375rem] text-bone placeholder:text-concrete/70 " +
  "transition-colors duration-200 focus:border-copper focus:outline-none focus-visible:outline-none " +
  "disabled:cursor-not-allowed disabled:opacity-50";

export const TextInput = forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement> & { invalid?: boolean }
>(function TextInput({ className, invalid, ...props }, ref) {
  return (
    <input
      ref={ref}
      aria-invalid={invalid || undefined}
      className={cn(controlClasses, invalid ? "border-[var(--color-danger)]" : "border-iron", className)}
      {...props}
    />
  );
});

export const TextArea = forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement> & { invalid?: boolean }
>(function TextArea({ className, invalid, rows = 6, ...props }, ref) {
  return (
    <textarea
      ref={ref}
      rows={rows}
      aria-invalid={invalid || undefined}
      className={cn(
        controlClasses,
        "resize-y",
        invalid ? "border-[var(--color-danger)]" : "border-iron",
        className,
      )}
      {...props}
    />
  );
});

export const Select = forwardRef<
  HTMLSelectElement,
  React.SelectHTMLAttributes<HTMLSelectElement> & { invalid?: boolean; options: readonly string[] }
>(function Select({ className, invalid, options, ...props }, ref) {
  return (
    <div className="relative">
      <select
        ref={ref}
        aria-invalid={invalid || undefined}
        className={cn(
          controlClasses,
          "appearance-none pr-11",
          invalid ? "border-[var(--color-danger)]" : "border-iron",
          className,
        )}
        {...props}
      >
        <option value="">Please select…</option>
        {options.map((option) => (
          <option key={option} value={option} className="bg-graphite text-bone">
            {option}
          </option>
        ))}
      </select>
      <Icon
        name="chevron-down"
        size={16}
        className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-concrete"
      />
    </div>
  );
});

export const Checkbox = forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement> & { label: React.ReactNode; error?: string }
>(function Checkbox({ label, error, className, id, ...props }, ref) {
  const generated = useId();
  const inputId = id ?? generated;

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <div className="flex items-start gap-3">
        <input
          ref={ref}
          id={inputId}
          type="checkbox"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${inputId}-error` : undefined}
          className={cn(
            "mt-0.5 h-5 w-5 shrink-0 cursor-pointer appearance-none border bg-ink/40 transition-colors",
            "checked:border-copper checked:bg-copper",
            "checked:bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%23f2f0eb%22 stroke-width=%223%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22><path d=%22m4 12 5 5L20 6%22/></svg>')] checked:bg-[length:14px] checked:bg-center checked:bg-no-repeat",
            error ? "border-[var(--color-danger)]" : "border-iron",
          )}
          {...props}
        />
        <label htmlFor={inputId} className="text-[0.875rem] leading-relaxed text-bone/75">
          {label}
        </label>
      </div>
      {error && (
        <p
          id={`${inputId}-error`}
          role="alert"
          className="flex items-start gap-2 pl-8 text-xs text-[var(--color-danger)]"
        >
          <Icon name="alert" size={14} className="mt-0.5 shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
});

/** Radio group used for short, mutually exclusive choices (contact preference). */
export function RadioGroup({
  legend,
  name,
  options,
  register,
  error,
}: {
  legend: string;
  name: string;
  options: readonly string[];
  register: React.InputHTMLAttributes<HTMLInputElement> & { ref?: React.Ref<HTMLInputElement> };
  error?: string;
}) {
  return (
    <fieldset className="flex flex-col gap-3">
      <legend className="mb-1 text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-mist">
        {legend}
      </legend>
      <div className="flex flex-wrap gap-3">
        {options.map((option) => (
          <label
            key={option}
            className="flex cursor-pointer items-center gap-2.5 border border-iron bg-ink/40 px-4 py-3 text-[0.875rem] text-bone/80 transition-colors has-[:checked]:border-copper has-[:checked]:text-bone"
          >
            <input
              type="radio"
              value={option}
              name={name}
              className="h-4 w-4 appearance-none rounded-full border border-iron transition-colors checked:border-[5px] checked:border-copper"
              {...register}
            />
            {option}
          </label>
        ))}
      </div>
      {error && (
        <p role="alert" className="text-xs text-[var(--color-danger)]">
          {error}
        </p>
      )}
    </fieldset>
  );
}

/** Honeypot — visually hidden, never focusable, ignored by assistive tech. */
export function Honeypot({
  register,
}: {
  register: React.InputHTMLAttributes<HTMLInputElement> & { ref?: React.Ref<HTMLInputElement> };
}) {
  return (
    <div aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
      <label htmlFor="company_website">Company website (leave blank)</label>
      <input
        id="company_website"
        type="text"
        tabIndex={-1}
        autoComplete="off"
        {...register}
      />
    </div>
  );
}

export function FormError({ message }: { message: string }) {
  return (
    <div
      role="alert"
      className="flex items-start gap-3 border border-[var(--color-danger)]/40 bg-[var(--color-danger)]/10 px-5 py-4 text-[0.875rem] text-bone/90"
    >
      <Icon name="alert" size={18} className="mt-0.5 shrink-0 text-[var(--color-danger)]" />
      <span>{message}</span>
    </div>
  );
}

export function SubmitButton({
  pending,
  children,
  pendingLabel = "Sending…",
  className,
}: {
  pending: boolean;
  children: React.ReactNode;
  pendingLabel?: string;
  className?: string;
}) {
  return (
    <button
      type="submit"
      disabled={pending}
      className={cn(
        "group/btn inline-flex h-14 items-center justify-center gap-3 bg-copper px-8 text-[0.9375rem] font-medium text-bone",
        "transition-colors duration-300 hover:bg-copper-soft hover:text-ink disabled:cursor-wait disabled:opacity-70",
        className,
      )}
    >
      {pending ? (
        <>
          <span
            aria-hidden="true"
            className="h-4 w-4 animate-spin rounded-full border-2 border-bone/30 border-t-bone"
          />
          {pendingLabel}
        </>
      ) : (
        <>
          {children}
          <Icon
            name="arrow-right"
            size={17}
            className="transition-transform duration-300 group-hover/btn:translate-x-1"
          />
        </>
      )}
    </button>
  );
}
