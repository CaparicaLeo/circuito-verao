"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";

import { ctaClasses } from "@/components/ui/CTAButton";
import { contact } from "@/data/event";
import { cn } from "@/lib/cn";

type Field = "name" | "email" | "phone" | "subject" | "message";
type Status = "idle" | "sending" | "success" | "error";

const FIELD_ORDER: Field[] = ["name", "email", "phone", "subject", "message"];

const inputClasses =
  "w-full min-w-0 rounded-control border border-line-strong bg-surface px-4 py-3.5 text-base text-ink transition-colors placeholder:text-ink-muted/70 hover:border-ink-muted aria-invalid:border-danger";

/**
 * As regras repetem as do CRM (crm_ts, StoreOpportunityRequest): o que o CRM
 * recusaria com 422 é barrado aqui, com a mensagem ao lado do campo, em vez
 * de virar um "não conseguimos enviar" genérico. O telefone é opcional, mas
 * se vier precisa passar pela mesma regra de caracteres de lá.
 */
const rules: Record<Field, (v: string) => boolean> = {
  name: (v) => v.trim().length >= 2,
  email: (v) => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v.trim()),
  phone: (v) => v.trim() === "" || (/^[\d\s()+\-.]+$/.test(v.trim()) && v.trim().length <= 30),
  subject: (v) => contact.subjects.some((s) => s.id === v),
  message: (v) => v.trim().length >= 2,
};

/**
 * Formulário de contato. Posta em /api/oportunidades (proxy com o token no
 * servidor), que grava uma oportunidade no CRM com
 * `source: "circuito-verao:contato"` e o assunto como `type` (ver
 * `contact.subjects` em data/event.ts).
 */
export function ContactForm({ className }: { className?: string }) {
  const uid = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const [values, setValues] = useState<Record<Field, string>>({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const { fields } = contact;

  // O formulário some no sucesso; o foco segue para a confirmação, senão o
  // leitor de tela fica num elemento que não existe mais.
  useEffect(() => {
    if (status === "success") successRef.current?.focus();
  }, [status]);

  const errorFor = (field: Field, state = values) => (rules[field](state[field]) ? "" : contact.errors[field]);

  const set = (field: Field, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    // Corrige a mensagem assim que o campo fica válido, sem esperar o blur.
    if (errors[field] && rules[field](value)) setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;

    const next: Partial<Record<Field, string>> = {};
    for (const field of FIELD_ORDER) {
      const msg = errorFor(field);
      if (msg) next[field] = msg;
    }
    setErrors(next);
    const first = FIELD_ORDER.find((f) => next[f]);
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[data-field="${first}"]`)?.focus();
      return;
    }

    const form = e.currentTarget;
    const subject = contact.subjects.find((s) => s.id === values.subject);

    setStatus("sending");
    try {
      const resp = await fetch("/api/oportunidades", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          phone: values.phone.trim(),
          // O assunto também vai escrito na mensagem: "Outro assunto" não tem
          // tipo no CRM, e assim quem lê a oportunidade vê o que foi marcado.
          message: `Assunto: ${subject?.label ?? ""}\n\n${values.message.trim()}`,
          source: "circuito-verao:contato",
          type: subject?.type ?? "",
          // Campo-isca: invisível para gente, preenchido por robô.
          website: (form.elements.namedItem("website") as HTMLInputElement | null)?.value ?? "",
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
        <h3 className="headline text-3xl">{contact.success.title}</h3>
        <p className="text-base leading-relaxed text-ink-muted">{contact.success.text}</p>
      </div>
    );
  }

  const errorId = (name: Field) => `${uid}-${name}-erro`;
  const fieldError = (name: Field) =>
    errors[name] ? (
      <p id={errorId(name)} className="text-sm text-danger">
        {errors[name]}
      </p>
    ) : null;

  const input = (
    name: Exclude<Field, "subject" | "message">,
    props: React.InputHTMLAttributes<HTMLInputElement> = {},
  ) => (
    <div className="flex min-w-0 flex-col gap-2">
      <label htmlFor={`${uid}-${name}`} className="text-sm font-semibold">
        {fields[name]}
      </label>
      <input
        id={`${uid}-${name}`}
        name={name}
        data-field={name}
        value={values[name]}
        onChange={(e) => set(name, e.target.value)}
        onBlur={() => setErrors((prev) => ({ ...prev, [name]: errorFor(name) }))}
        aria-invalid={errors[name] ? true : undefined}
        aria-describedby={errors[name] ? errorId(name) : undefined}
        className={inputClasses}
        {...props}
      />
      {fieldError(name)}
    </div>
  );

  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={onSubmit}
      className={cn("flex flex-col gap-6 rounded-card border border-line bg-surface-alt p-6 sm:p-10", className)}
    >
      {input("name", { autoComplete: "name", required: true })}
      <div className="grid gap-6 sm:grid-cols-2">
        {input("email", { type: "email", autoComplete: "email", inputMode: "email", required: true })}
        {input("phone", { type: "tel", autoComplete: "tel", inputMode: "tel", placeholder: fields.phonePlaceholder })}
      </div>

      <fieldset
        className="flex flex-col gap-3"
        aria-invalid={errors.subject ? true : undefined}
        aria-describedby={errors.subject ? errorId("subject") : undefined}
      >
        <legend className="mb-3 text-sm font-semibold">{fields.subject}</legend>
        <div className="grid gap-3 sm:grid-cols-2">
          {contact.subjects.map((subject, i) => {
            const checked = values.subject === subject.id;
            return (
              <label
                key={subject.id}
                className={cn(
                  "flex cursor-pointer items-center gap-3 rounded-control border bg-surface px-4 py-3.5 text-sm transition-colors",
                  checked ? "border-accent-ink" : "border-line-strong hover:border-ink-muted",
                )}
              >
                <input
                  type="radio"
                  name="subject"
                  value={subject.id}
                  checked={checked}
                  data-field={i === 0 ? "subject" : undefined}
                  onChange={() => set("subject", subject.id)}
                  className="size-4.5 shrink-0 accent-accent-ink"
                />
                {subject.label}
              </label>
            );
          })}
        </div>
        {fieldError("subject")}
      </fieldset>

      <div className="flex flex-col gap-2">
        <label htmlFor={`${uid}-message`} className="text-sm font-semibold">
          {fields.message}
        </label>
        <textarea
          id={`${uid}-message`}
          name="message"
          data-field="message"
          rows={5}
          maxLength={2000}
          value={values.message}
          placeholder={fields.messagePlaceholder}
          onChange={(e) => set("message", e.target.value)}
          onBlur={() => setErrors((prev) => ({ ...prev, message: errorFor("message") }))}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? errorId("message") : undefined}
          className={cn(inputClasses, "resize-y")}
        />
        {fieldError("message")}
      </div>

      {/* Campo-isca fora da tela: gente não vê nem alcança com Tab. */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={`${uid}-website`}>Não preencha</label>
        <input id={`${uid}-website`} name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <p className="text-xs leading-relaxed text-ink-muted">
        {contact.privacy.text}{" "}
        <Link href={contact.privacy.href} className="text-accent-ink underline underline-offset-2">
          {contact.privacy.linkLabel}
        </Link>
        .
      </p>

      <button
        type="submit"
        disabled={status === "sending"}
        className={cn(ctaClasses(), "w-full cursor-pointer transition-opacity hover:opacity-90 disabled:cursor-wait disabled:opacity-60")}
      >
        {status === "sending" ? contact.sendingLabel : contact.submitLabel}
        <span aria-hidden className="text-base leading-none">
          →
        </span>
      </button>

      <p role="alert" className="text-sm text-danger empty:hidden">
        {status === "error" ? contact.errors.submit : ""}
      </p>
    </form>
  );
}
