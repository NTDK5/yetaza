"use client"

import { RemoteAssetImage } from "@/components/figma-image"
import Link from "next/link"
import { zodResolver } from "@hookform/resolvers/zod"
import { Loader2 } from "lucide-react"
import { useForm } from "react-hook-form"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { assets } from "@/lib/assets"
import { siteConfig } from "@/lib/site"
import {
  newsletterSchema,
  type NewsletterInput,
} from "@/lib/validations/newsletter"

export function NewsletterForm() {
  const form = useForm<NewsletterInput>({
    resolver: zodResolver(newsletterSchema),
    defaultValues: { email: "" },
  })

  async function onSubmit(values: NewsletterInput) {
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      })
      const data = (await res.json()) as { ok?: boolean; error?: string }
      if (!res.ok || !data.ok) throw new Error(data.error || "Request failed")
      toast.success("You are on the list", {
        description: "Look for a welcome note in your inbox soon.",
      })
      form.reset()
    } catch (e) {
      const message = e instanceof Error ? e.message : "Please try again."
      toast.error("Subscription failed", { description: message })
    }
  }

  return (
    <form
      onSubmit={form.handleSubmit(onSubmit)}
      className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-stretch"
    >
      <Input
        type="email"
        autoComplete="email"
        placeholder="Your email address"
        aria-invalid={!!form.formState.errors.email}
        {...form.register("email")}
        className="h-10 flex-1 rounded-md border-cream/25 bg-soil/40 text-cream placeholder:text-cream/45"
      />
      <Button
        type="submit"
        disabled={form.formState.isSubmitting}
        className="h-10 shrink-0 rounded-md bg-cream px-5 text-xs font-medium text-soil hover:bg-cream/90 sm:text-sm"
      >
        {form.formState.isSubmitting ? (
          <Loader2 className="size-4 animate-spin" aria-hidden />
        ) : (
          "Subscribe"
        )}
      </Button>
    </form>
  )
}

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-soil text-cream">
      <div className="pointer-events-none absolute inset-0 opacity-40">
        <RemoteAssetImage
          src={assets.footerBg}
          alt=""
          fill
          className="object-cover"
          sizes="100vw"
        />
      </div>
      <div className="relative mx-auto max-w-6xl px-4 pb-12 pt-16 sm:px-6 lg:px-8">
        <div className="mb-12 flex justify-center">
          <RemoteAssetImage
            src={assets.footerLogo}
            alt="Ye'taza"
            width={160}
            height={120}
            className="h-24 w-auto object-contain"
            // style={{ width: "auto", height: "auto" }}
          />
        </div>

        {/* One row: Reach us | Quick links | Legal | Newsletter */}
        <div className="grid gap-10 border-b border-cream/15 pb-10 sm:grid-cols-2 lg:grid-cols-4 lg:items-start lg:gap-8">
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-cream">
              Reach us
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-cream/85">
              <li>{siteConfig.contact.phone}</li>
              <li>{siteConfig.contact.email}</li>
              <li>{siteConfig.contact.address}</li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-cream">
              Quick links
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-cream/85">
              <li>
                <Link href="#about" className="hover:text-cream">
                  About
                </Link>
              </li>
              <li>
                <Link href="#contact" className="hover:text-cream">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="#blog" className="hover:text-cream">
                  Blogs
                </Link>
              </li>
              <li>
                <Link href="#products" className="hover:text-cream">
                  Our products
                </Link>
              </li>
              <li>
                <span className="opacity-60">Downloads</span>
              </li>
              <li>
                <span className="opacity-60">Community</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-cream">
              Legal
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-cream/85">
              <li>
                <span className="opacity-60">Privacy policy</span>
              </li>
              <li>
                <span className="opacity-60">Terms &amp; services</span>
              </li>
              <li>
                <span className="opacity-60">Terms of use</span>
              </li>
            </ul>
          </div>

          <div className="rounded-xl bg-cream/10 p-4 ring-1 ring-cream/15 backdrop-blur-sm">
            <h3 className="text-sm font-semibold text-cream">
              Join our newsletter
            </h3>
            <NewsletterForm />
            <p className="mt-2 text-[11px] leading-snug text-cream/55">
              We send gentle updates — recipes, harvest notes, and new blends.
              Unsubscribe anytime.
            </p>
          </div>
        </div>

        <p className="mt-10 text-center text-xs text-cream/60 sm:text-left">
          © {new Date().getFullYear()} {siteConfig.name}. Crafted with care in
          Ethiopia.
        </p>
      </div>
    </footer>
  )
}
