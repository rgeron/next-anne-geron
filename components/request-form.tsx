"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { requestUnavailable, type RequestResult } from "@/lib/request-result";
import { cn } from "@/lib/utils";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";

type Field = {
  name: string;
  label: string;
  hint?: string;
  optional?: boolean;
  wide?: boolean;
} & (
  | { type?: "text" | "email" | "tel"; autoComplete?: string }
  | { type: "textarea"; rows: number }
  | { type: "select"; options: readonly { value: string; label: string }[] }
);

export const nameField = {
  name: "name",
  label: "Nom complet",
  autoComplete: "name",
} satisfies Field;

export const emailField = {
  name: "email",
  label: "Adresse e-mail",
  type: "email",
  autoComplete: "email",
} satisfies Field;

export const phoneField = {
  name: "phone",
  label: "Téléphone",
  type: "tel",
  autoComplete: "tel",
} satisfies Field;

type RequestFormProps = {
  id: string;
  fields: readonly Field[];
  submitLabel: string;
  successMessage: string;
  send: (formData: FormData) => Promise<RequestResult>;
  children?: ReactNode;
};

export function RequestForm({
  id,
  fields,
  submitLabel,
  successMessage,
  send,
  children,
}: RequestFormProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const submitting = useRef(false);
  const [isPending, setIsPending] = useState(false);
  const [result, setResult] = useState<RequestResult | null>(null);

  useEffect(() => {
    if (result?.success === false && result.fieldErrors) {
      formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
    }
  }, [result]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current) return;

    const form = event.currentTarget;
    const formData = new FormData(form);
    submitting.current = true;
    setIsPending(true);
    setResult(null);

    try {
      const response = await send(formData);
      if (response.success) form.reset();
      setResult(response);
    } catch {
      setResult(requestUnavailable);
    } finally {
      submitting.current = false;
      setIsPending(false);
    }
  }

  const fieldErrors = result?.success === false ? result.fieldErrors : undefined;

  return (
    <form
      ref={formRef}
      id={id}
      aria-label={submitLabel}
      method="post"
      noValidate
      onSubmit={handleSubmit}
      className="w-full space-y-5 text-base text-site-ink"
    >
      {process.env.NODE_ENV === "development" && (
        <p className="rounded-lg border border-site-line bg-white/70 px-4 py-2.5 text-sm text-site-forest">
          Aperçu local. Les envois sont simulés.
        </p>
      )}

      <fieldset disabled={isPending} className="grid min-w-0 gap-x-4 gap-y-5 sm:grid-cols-2">
        {fields.map((field) => (
          <RequestField
            key={field.name}
            id={`${id}-${field.name}`}
            field={field}
            error={fieldErrors?.[field.name]}
          />
        ))}
        {children}
      </fieldset>

      <Button
        type="submit"
        disabled={isPending}
        className="site-focus min-h-11 w-full rounded-full bg-site-forest px-5 text-base text-white hover:bg-site-forest-hover sm:w-auto"
      >
        {isPending ? "Envoi en cours…" : submitLabel}
      </Button>

      <div>
        <div role="status">
          {isPending && (
            <p className="text-sm text-site-muted">Envoi en cours. Veuillez patienter.</p>
          )}
          {result?.success && (
            <p className="rounded-lg border border-site-line bg-site-sage px-4 py-3 font-medium text-site-forest">
              {result.simulated
                ? "Simulation réussie. Aucun e-mail n’a été envoyé."
                : successMessage}
            </p>
          )}
        </div>
        <div role="alert">
          {result?.success === false && (
            <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 font-medium text-red-900">
              {result.error}
            </p>
          )}
        </div>
      </div>
    </form>
  );
}

function RequestField({ id, field, error }: { id: string; field: Field; error?: string }) {
  const hintId = field.hint ? `${id}-indication` : undefined;
  const errorId = error ? `${id}-erreur` : undefined;

  const controlProps = {
    id,
    name: field.name,
    required: !field.optional,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": [hintId, errorId].filter(Boolean).join(" ") || undefined,
    className: cn(
      "site-focus min-h-11 w-full border-[#949e92] bg-white text-base focus-visible:ring-2 focus-visible:ring-site-forest md:text-base",
      error && "border-red-700"
    ),
  };

  return (
    <div className={cn("min-w-0 space-y-1.5", field.wide && "sm:col-span-2")}>
      <label htmlFor={id} className="block text-sm font-semibold">
        {field.label}
        {field.optional && <span className="font-normal text-site-muted"> (facultatif)</span>}
      </label>
      {field.hint && <p id={hintId} className="text-sm text-site-muted">{field.hint}</p>}

      {field.type === "textarea" ? (
        <Textarea rows={field.rows} {...controlProps} />
      ) : field.type === "select" ? (
        <select
          {...controlProps}
          className={cn(controlProps.className, "rounded-md border px-3 py-2 disabled:opacity-50")}
          defaultValue=""
        >
          <option value="" disabled>Choisir une option</option>
          {field.options.map(({ value, label }) => (
            <option key={value} value={value}>{label}</option>
          ))}
        </select>
      ) : (
        <Input type={field.type ?? "text"} autoComplete={field.autoComplete} {...controlProps} />
      )}

      {error && <p id={errorId} className="text-sm font-medium text-red-800">{error}</p>}
    </div>
  );
}
