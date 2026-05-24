"use client"

import { RemoteAssetImage } from "@/components/figma-image"
import { ScrollReveal } from "@/components/motion/scroll-reveal"
import Link from "next/link"
import { Globe, Mail, MapPin, MessageCircle, Phone, Share2 } from "lucide-react"

import { ContactForm } from "@/components/forms/contact-form"
import { assets } from "@/lib/assets"
import { contactOverlapMarginClass } from "@/lib/pre-contact-overlap"
import { siteConfig } from "@/lib/site"
import { cn } from "@/lib/utils"

/** Pulled up with -mt so ~half of PreContactStrip art sits under this block; z-10 above strip z-0. */
export function ContactSection() {
  return (
    <section
      id="contact"
      className={cn(
        "relative z-10 scroll-mt-24 snap-start overflow-hidden bg-forest py-16 sm:scroll-mt-28 sm:py-28",
        contactOverlapMarginClass
      )}
    >
      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute inset-0 bg-forest/80" aria-hidden />
        <RemoteAssetImage
          src={assets.contactLeaves}
          alt=""
          fill
          className="object-cover opacity-90 saturate-[1.05]"
          sizes="100vw"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-soil/15 via-transparent to-soil/25" />
      </div>

      <div className="relative z-[5] mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="mx-auto mb-10 max-w-2xl text-center text-cream sm:mb-12">
          <h2 className="font-display text-[clamp(2rem,4vw,2.75rem)] font-bold tracking-[0.04em]">
            Let&apos;s grow together
          </h2>
          <p className="mt-3 text-sm text-cream/85 sm:text-base">
            Any question or remarks? Just write us a message.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.08}>
          <div className="overflow-hidden rounded-2xl bg-cream/40 shadow-[0_30px_90px_-50px_rgba(0,0,0,0.45)] ring-1 ring-white/25 backdrop-blur-sm sm:rounded-3xl">
            <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
              <aside className="relative min-h-[260px] overflow-hidden bg-gradient-to-br from-soil via-forest to-forest text-cream sm:min-h-[320px] lg:min-h-[480px]">
                <div className="relative flex h-full flex-col gap-6 p-6 sm:gap-8 sm:p-10">
                  <div>
                    <h3 className="font-display text-xl font-bold text-cream/95">
                      Contact information
                    </h3>
                    <p className="mt-2 text-sm font-medium text-cream/95">
                      {siteConfig.contact.companyName}
                    </p>
                    <p className="mt-3 max-w-sm text-sm leading-relaxed text-cream/80">
                      Whether you&apos;re a retailer, distributor, or partner,
                      we&apos;d love to hear from you and explore how we can bring
                      wholesome goodness to more people together.
                    </p>
                  </div>

                  <ul className="flex flex-col gap-4 text-sm sm:gap-5">
                    {siteConfig.contact.phones.map((phone) => (
                      <li key={phone} className="flex items-start gap-3">
                        <Phone className="mt-0.5 size-5 shrink-0 text-cream/90" />
                        <a
                          href={`tel:${phone.replace(/\s/g, "")}`}
                          className="text-cream/90 underline-offset-4 hover:underline"
                        >
                          Tel {phone}
                        </a>
                      </li>
                    ))}
                    <li className="flex items-start gap-3">
                      <Mail className="mt-0.5 size-5 shrink-0 text-cream/90" />
                      <a
                        href={`mailto:${siteConfig.contact.email}`}
                        className="text-cream/90 underline-offset-4 hover:underline"
                      >
                        {siteConfig.contact.email}
                      </a>
                    </li>
                    <li className="flex items-start gap-3">
                      <MapPin className="mt-0.5 size-5 shrink-0 text-cream/90" />
                      <span className="text-cream/90">
                        {siteConfig.contact.address}
                      </span>
                    </li>
                  </ul>

                  <div className="mt-auto flex gap-3 pt-2 sm:gap-4 sm:pt-4">
                    <Link
                      href={siteConfig.contact.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn(
                        "rounded-full border border-cream/30 p-2.5 text-cream/90 transition hover:bg-cream/10",
                        "motion-safe:hover:scale-105"
                      )}
                      aria-label="Social — Instagram"
                    >
                      <Share2 className="size-5" />
                    </Link>
                    <Link
                      href="https://twitter.com"
                      className={cn(
                        "rounded-full border border-cream/30 p-2.5 text-cream/90 transition hover:bg-cream/10",
                        "motion-safe:hover:scale-105"
                      )}
                      aria-label="Social — X / Twitter"
                    >
                      <MessageCircle className="size-5" />
                    </Link>
                    <Link
                      href="https://linkedin.com"
                      className={cn(
                        "rounded-full border border-cream/30 p-2.5 text-cream/90 transition hover:bg-cream/10",
                        "motion-safe:hover:scale-105"
                      )}
                      aria-label="Social — LinkedIn"
                    >
                      <Globe className="size-5" />
                    </Link>
                  </div>
                </div>
              </aside>

              <div className="bg-cream/35 p-5 backdrop-blur-[2px] sm:p-10">
                <ContactForm />
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
