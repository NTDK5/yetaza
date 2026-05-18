"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { Loader2 } from "lucide-react"
import { useForm } from "react-hook-form"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  contactSchema,
  type ContactInput,
  contactSubjects,
} from "@/lib/validations/contact"

const subjectCopy: Record<(typeof contactSubjects)[number], string> = {
  general: "General inquiry",
  wholesale: "Wholesale & distribution",
  press: "Press & media",
  other: "Something else",
}

export function ContactForm() {
  const form = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      subject: "general",
      message: "",
    },
  })

  async function onSubmit(values: ContactInput) {
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      })
      const data = (await res.json()) as { ok?: boolean; error?: string }

      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Something went wrong")
      }

      toast.success("Message sent", {
        description: "We will get back to you shortly.",
      })
      form.reset({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        subject: "general",
        message: "",
      })
    } catch (e) {
      const message = e instanceof Error ? e.message : "Please try again."
      toast.error("Could not send", { description: message })
    }
  }

  return (
    <form
      onSubmit={form.handleSubmit(onSubmit)}
      className="flex flex-col gap-6"
      noValidate
    >
      <FieldGroup className="gap-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field data-invalid={!!form.formState.errors.firstName}>
            <FieldLabel htmlFor="firstName">First name</FieldLabel>
            <Input
              id="firstName"
              autoComplete="given-name"
              aria-invalid={!!form.formState.errors.firstName}
              {...form.register("firstName")}
              className="h-11 rounded-lg border-soil/20 bg-white/90 text-soil placeholder:text-muted-foreground focus-visible:border-terracotta focus-visible:ring-terracotta/30"
            />
            <FieldError errors={[form.formState.errors.firstName]} />
          </Field>
          <Field data-invalid={!!form.formState.errors.lastName}>
            <FieldLabel htmlFor="lastName">Last name</FieldLabel>
            <Input
              id="lastName"
              autoComplete="family-name"
              aria-invalid={!!form.formState.errors.lastName}
              {...form.register("lastName")}
              className="h-11 rounded-lg border-soil/20 bg-white/90 text-soil placeholder:text-muted-foreground focus-visible:border-terracotta focus-visible:ring-terracotta/30"
            />
            <FieldError errors={[form.formState.errors.lastName]} />
          </Field>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field data-invalid={!!form.formState.errors.email}>
            <FieldLabel htmlFor="email">Email</FieldLabel>
            <Input
              id="email"
              type="email"
              autoComplete="email"
              aria-invalid={!!form.formState.errors.email}
              {...form.register("email")}
              className="h-11 rounded-lg border-soil/20 bg-white/90 text-soil placeholder:text-muted-foreground focus-visible:border-terracotta focus-visible:ring-terracotta/30"
            />
            <FieldError errors={[form.formState.errors.email]} />
          </Field>
          <Field data-invalid={!!form.formState.errors.phone}>
            <FieldLabel htmlFor="phone">Phone number</FieldLabel>
            <Input
              id="phone"
              type="tel"
              autoComplete="tel"
              aria-invalid={!!form.formState.errors.phone}
              {...form.register("phone")}
              className="h-11 rounded-lg border-soil/20 bg-white/90 text-soil placeholder:text-muted-foreground focus-visible:border-terracotta focus-visible:ring-terracotta/30"
            />
            <FieldError errors={[form.formState.errors.phone]} />
          </Field>
        </div>

        <Field data-invalid={!!form.formState.errors.subject}>
          <p
            id="subject-label"
            className="text-sm font-medium leading-none text-soil"
          >
            Select subject
          </p>
          <div
            role="radiogroup"
            aria-labelledby="subject-label"
            className="flex flex-wrap gap-4 pt-1"
          >
            {contactSubjects.map((value) => (
              <label
                key={value}
                className="inline-flex cursor-pointer items-center gap-2 text-sm text-soil"
              >
                <input
                  type="radio"
                  value={value}
                  className="size-3.5 accent-terracotta"
                  {...form.register("subject")}
                />
                <span>{subjectCopy[value]}</span>
              </label>
            ))}
          </div>
          <FieldError errors={[form.formState.errors.subject]} />
        </Field>

        <Field data-invalid={!!form.formState.errors.message}>
          <FieldLabel htmlFor="message">Message</FieldLabel>
          <Textarea
            id="message"
            rows={5}
            aria-invalid={!!form.formState.errors.message}
            {...form.register("message")}
            placeholder="Share how we can help..."
            className="min-h-[140px] rounded-xl border-soil/20 bg-white/90 text-soil placeholder:text-muted-foreground focus-visible:border-terracotta focus-visible:ring-terracotta/30"
          />
          <FieldError errors={[form.formState.errors.message]} />
        </Field>
      </FieldGroup>

      <div className="flex justify-end pt-1">
        <Button
          type="submit"
          disabled={form.formState.isSubmitting}
          className="inline-flex h-11 min-w-[9.5rem] items-center justify-center gap-2 rounded-full bg-terracotta px-8 text-sm font-medium text-cream shadow-[0_10px_40px_-18px_rgba(175,62,37,0.55)] hover:bg-terracotta/95"
        >
          {form.formState.isSubmitting ? (
            <>
              <Loader2 className="size-4 animate-spin" aria-hidden />
              <span className="ml-2">Sending</span>
            </>
          ) : (
            "Send message"
          )}
        </Button>
      </div>
    </form>
  )
}
