"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "motion/react";
import { AlertCircle, Check, Loader2 } from "lucide-react";
import { useId, useState, useTransition } from "react";
import { Controller, useForm } from "react-hook-form";
import { sendContact } from "@/app/contact/actions";
import { Button } from "@/components/ui/Button";
import { Field, FieldError, fieldLabel, Input, Select, Textarea } from "@/components/ui/Field";
import { budgetOptions, contactPage, countries } from "@/content/contact";
import { site } from "@/content/site";
import { contactSchema, serviceOptions, type ContactInput } from "@/lib/contact-schema";
import { cn } from "@/lib/utils";

const chipBase =
  "inline-flex h-11 items-center justify-center rounded-full border px-4 text-body-sm transition-colors duration-180 cursor-pointer select-none has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-hot-pink";
const chipOn = "border-hot-pink bg-soft-blush text-ink-black";
const chipOff = "border-light-outline bg-pure-white text-ink-black hover:border-ink-black/40";

export function ContactForm() {
  const id = useId();
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [pending, startTransition] = useTransition();

  const {
    register,
    handleSubmit,
    control,
    setError,
    reset,
    formState: { errors },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", brand: "", website: "", services: [], message: "", fax: "" },
    mode: "onTouched",
  });

  const onSubmit = (values: ContactInput) => {
    setStatus("idle");
    startTransition(async () => {
      try {
        const res = await sendContact(values);
        if (res.ok) {
          setStatus("success");
          reset();
          return;
        }
        if (res.fieldErrors) {
          for (const [field, msgs] of Object.entries(res.fieldErrors)) {
            if (msgs?.[0]) setError(field as keyof ContactInput, { message: msgs[0] });
          }
        }
        setStatus("error");
      } catch {
        setStatus("error");
      }
    });
  };

  const err = (name: keyof ContactInput) => errors[name]?.message as string | undefined;
  const describedBy = (name: keyof ContactInput) => (err(name) ? `${id}-${name}-error` : undefined);

  if (status === "success") {
    return (
      <motion.div
        role="status"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex min-h-[420px] flex-col items-start justify-center gap-6"
      >
        <span className="flex size-14 items-center justify-center rounded-full bg-hot-pink text-ink-black shadow-glow">
          <Check className="size-7" aria-hidden="true" />
        </span>
        <h2 className="type-headline-lg">Message sent.</h2>
        <p className="max-w-md text-body-md text-muted-grey md:text-[1.125rem]">{contactPage.success}</p>
        <Button variant="outline-dark" onClick={() => setStatus("idle")}>
          Send another message
        </Button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate aria-describedby={`${id}-privacy`} className="flex flex-col gap-7">
      <div className="grid gap-7 md:grid-cols-2 md:gap-6">
        <Field label="Your name" htmlFor={`${id}-name`} error={err("name")}>
          <Input id={`${id}-name`} autoComplete="name" placeholder="Jane Smith" invalid={!!err("name")} aria-invalid={!!err("name")} aria-describedby={describedBy("name")} {...register("name")} />
        </Field>
        <Field label="Work email" htmlFor={`${id}-email`} error={err("email")}>
          <Input id={`${id}-email`} type="email" autoComplete="email" inputMode="email" placeholder="jane@yourbrand.com" invalid={!!err("email")} aria-invalid={!!err("email")} aria-describedby={describedBy("email")} {...register("email")} />
        </Field>
        <Field label="Brand or company" htmlFor={`${id}-brand`} error={err("brand")}>
          <Input id={`${id}-brand`} autoComplete="organization" placeholder="Your brand name" invalid={!!err("brand")} aria-invalid={!!err("brand")} aria-describedby={describedBy("brand")} {...register("brand")} />
        </Field>
        <Field label="Website or Instagram" htmlFor={`${id}-website`} error={err("website")} optional>
          <Input id={`${id}-website`} autoComplete="url" placeholder="yourbrand.com or @yourbrand" {...register("website")} />
        </Field>
        <Field label="Country" htmlFor={`${id}-country`} error={err("country")} className="md:col-span-2">
          <Select id={`${id}-country`} autoComplete="country-name" defaultValue="" invalid={!!err("country")} aria-invalid={!!err("country")} aria-describedby={describedBy("country")} {...register("country")}>
            <option value="" disabled>
              Choose your country
            </option>
            {countries.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </Select>
        </Field>
      </div>

      {/* Services: multi-select chips */}
      <Controller
        control={control}
        name="services"
        render={({ field }) => (
          <fieldset aria-describedby={describedBy("services")}>
            <legend className={cn(fieldLabel, "mb-3")}>What do you need?</legend>
            <div className="flex flex-wrap gap-2.5">
              {serviceOptions.map((opt) => {
                const checked = field.value?.includes(opt);
                return (
                  <label key={opt} className={cn(chipBase, checked ? chipOn : chipOff)}>
                    <input
                      type="checkbox"
                      className="sr-only"
                      checked={checked}
                      onBlur={field.onBlur}
                      onChange={(e) =>
                        field.onChange(e.target.checked ? [...(field.value ?? []), opt] : (field.value ?? []).filter((v) => v !== opt))
                      }
                    />
                    {opt}
                  </label>
                );
              })}
            </div>
            <FieldError id={`${id}-services-error`} message={err("services")} />
          </fieldset>
        )}
      />

      {/* Budget: single-select chips */}
      <fieldset aria-describedby={describedBy("budget")}>
        <legend className={cn(fieldLabel, "mb-3")}>Monthly budget (USD)</legend>
        <Controller
          control={control}
          name="budget"
          render={({ field }) => (
            <div className="grid grid-cols-2 gap-2.5 md:grid-cols-4">
              {budgetOptions.map((opt) => (
                <label key={opt} className={cn(chipBase, "font-mono text-mono-sm font-bold", field.value === opt ? chipOn : chipOff)}>
                  <input type="radio" name={field.name} value={opt} className="sr-only" checked={field.value === opt} onChange={() => field.onChange(opt)} onBlur={field.onBlur} />
                  {opt}
                </label>
              ))}
            </div>
          )}
        />
        <FieldError id={`${id}-budget-error`} message={err("budget")} />
      </fieldset>

      <Field label="Anything else we should know?" htmlFor={`${id}-message`} error={err("message")} optional>
        <Textarea id={`${id}-message`} rows={5} placeholder="Your goals, timeline, links" {...register("message")} />
      </Field>

      {/* Honeypot: hidden from people and assistive tech */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={`${id}-fax`}>Fax number</label>
        <input id={`${id}-fax`} type="text" tabIndex={-1} autoComplete="off" {...register("fax")} />
      </div>

      <AnimatePresence>
        {status === "error" && (
          <motion.div
            role="alert"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="flex items-start gap-3 rounded-md border border-deep-magenta/30 bg-soft-blush/60 p-4 text-body-sm text-ink-black"
          >
            <AlertCircle className="mt-0.5 size-5 shrink-0 text-deep-magenta" aria-hidden="true" />
            <p>
              Something went wrong. Please try again or email us at{" "}
              <a href={`mailto:${site.email}`} className="font-semibold underline underline-offset-2">
                {site.email}
              </a>
              .
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6">
        <Button type="submit" size="lg" disabled={pending} aria-busy={pending}>
          {pending && <Loader2 className="size-5 animate-spin" aria-hidden="true" />}
          {pending ? "Sending…" : contactPage.submit}
        </Button>
        <p id={`${id}-privacy`} className="text-body-sm text-muted-grey">
          {contactPage.privacyNote}
        </p>
      </div>
    </form>
  );
}
