"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";

import { ctaClasses } from "@/components/ui/CTAButton";
import { marcas } from "@/data/marcas";
import { cn } from "@/lib/cn";

type Field = "name" | "company" | "email" | "phone" | "message";
type Status = "idle" | "sending" | "success" | "error";

const inputClasses =
  "w-full min-w-0 rounded-control border border-line-strong bg-surface px-4 py-3.5 text-base text-ink transition-colors placeholder:text-ink-muted/70 hover:border-ink-muted aria-invalid:border-danger";

const required: Partial<Record<Field, (v: string) => boolean>> = {
  name: (v) => v.trim().length >= 2,
  company: (v) => v.trim().length >= 2,
  email: (v) => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v.trim()),
};

/**
 * Contato comercial. Posta em /api/oportunidades (proxy com o token no
 * servidor), que grava no CRM como `type: "patrocinio"` e
 * `source: "circuito-verao:marcas"` — o filtro que o comercial usa lá.
 *
 * O backend não tem campo de empresa: ela entra na primeira linha da mensagem.
 */
export function BrandLeadForm({ className }: { className?: string }) {
  const uid = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const [values, setValues] = useState<Record<Field, string>>({ name: "", company: "", email: "", phone: "", message: "" });
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const { fields, errors: copy } = marcas.lead;

  useEffect(() => {
    if (status === "success") successRef.current?.focus();
  }, [status]);

  const errorFor = (field: Field) => {
    const rule = required[field];
    if (!rule || rule(values[field])) return "";
    return copy[field as keyof typeof copy] ?? "";
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;

    const next: Partial<Record<Field, string>> = {};
    for (const field of Object.keys(required) as Field[]) {
      const msg = errorFor(field);
      if (msg) next[field] = msg;
    }
    setErrors(next);
    const first = (Object.keys(required) as Field[]).find((f) => next[f]);
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setStatus("sending");
    try {
      const resp = await fetch("/api/oportunidades", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: values.name,
          email: values.email,
          phone: values.phone,
          message: `Empresa: ${values.company.trim()}\n\n${values.message.trim()}`,
          source: "circuito-verao:marcas",
          type: "patrocinio",
        }),
      });
      if (!resp.ok) throw new Error(String(resp.status));
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        role="status"
        className={cn("flex flex-col gap-4 rounded-card border border-line bg-surface-alt p-6 outline-none sm:p-10", className)}
      >
        <span aria-hidden className="grid size-12 place-items-center rounded-control bg-accent text-xl text-night">
          ✓
        </span>
        <h3 className="headline text-3xl">{marcas.lead.success.title}</h3>
        <p className="text-base leading-relaxed text-ink-muted">{marcas.lead.success.text}</p>
      </div>
    );
  }

  const field = (name: Field, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <div className="flex min-w-0 flex-col gap-2">
      <label htmlFor={`${uid}-${name}`} className="text-sm font-semibold">
        {fields[name]}
      </label>
      <input
        id={`${uid}-${name}`}
        name={name}
        value={values[name]}
        onChange={(e) => setValues((prev) => ({ ...prev, [name]: e.target.value }))}
        onBlur={() => setErrors((prev) => ({ ...prev, [name]: errorFor(name) }))}
        aria-invalid={errors[name] ? true : undefined}
        aria-describedby={errors[name] ? `${uid}-${name}-erro` : undefined}
        className={inputClasses}
        {...props}
      />
      {errors[name] ? (
        <p id={`${uid}-${name}-erro`} className="text-sm text-danger">
          {errors[name]}
        </p>
      ) : null}
    </div>
  );

  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={onSubmit}
      className={cn("flex flex-col gap-6 rounded-card border border-line bg-surface-alt p-6 sm:p-10", className)}
    >
      <div className="grid gap-6 sm:grid-cols-2">
        {field("name", { autoComplete: "name", required: true })}
        {field("company", { autoComplete: "organization", required: true })}
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        {field("email", { type: "email", autoComplete: "email", inputMode: "email", required: true })}
        {field("phone", { type: "tel", autoComplete: "tel", inputMode: "tel" })}
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor={`${uid}-message`} className="text-sm font-semibold">
          {fields.message}
        </label>
        <textarea
          id={`${uid}-message`}
          name="message"
          rows={4}
          value={values.message}
          placeholder={fields.messagePlaceholder}
          onChange={(e) => setValues((prev) => ({ ...prev, message: e.target.value }))}
          className={cn(inputClasses, "resize-y")}
        />
      </div>

      <p className="text-xs leading-relaxed text-ink-muted">{marcas.lead.privacy}</p>

      <button
        type="submit"
        disabled={status === "sending"}
        className={cn(ctaClasses(), "w-full cursor-pointer transition-opacity hover:opacity-90 disabled:cursor-wait disabled:opacity-60")}
      >
        {status === "sending" ? marcas.lead.sendingLabel : marcas.lead.submitLabel}
        <span aria-hidden className="text-base leading-none">
          →
        </span>
      </button>

      <p role="alert" className="text-sm text-danger empty:hidden">
        {status === "error" ? copy.submit : ""}
      </p>
    </form>
  );
}
