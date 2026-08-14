import { AboutSection } from "@/components/sections/about-section"
import { BlogSection } from "@/components/sections/blog-section"
import { ContactSection } from "@/components/sections/contact-section"
import { PreContactStrip } from "@/components/sections/pre-contact-strip"
import { HeroSection } from "@/components/sections/hero-section"
import { NewsSection } from "@/components/sections/news-section"
import { ProductsSection } from "@/components/sections/products-section"
import { SiteFooter } from "@/components/layout/site-footer"
import { SiteHeader } from "@/components/layout/site-header"

export default function HomePage() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-cream focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-soil focus:outline-none focus:ring-2 focus:ring-terracotta"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main" className="overflow-x-hidden">
        <HeroSection />
        <AboutSection />
        <ProductsSection />
        <BlogSection />
        <NewsSection />
        <div className="relative overflow-x-clip overflow-y-visible">
          <PreContactStrip />
          <ContactSection />
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
