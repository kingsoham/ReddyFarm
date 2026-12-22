import { ArrowUp, MessageCircle } from 'lucide-react'
import { BrandLogo } from '@/components/BrandLogo'
import { DIVISIONS, FARM_CONFIG, buildWhatsAppUrl, type FarmDivision } from '@/data/farmData'

const CURRENT_YEAR = new Date().getFullYear()

interface FooterProps {
  onSelectDivision?: (category: FarmDivision['category']) => void
}

export function Footer({ onSelectDivision }: FooterProps) {
  const year = CURRENT_YEAR

  return (
    <footer className="bg-forest-deep text-cream">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-10 border-b border-cream/12 pb-12 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <BrandLogo tone="light" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-cream/80">
              {FARM_CONFIG.tagline} A family-owned agricultural and livestock enterprise combining
              traditional care with modern farming practices.
            </p>
            <p className="mt-4 text-[11px] font-semibold tracking-[0.22em] text-beige/85 uppercase">
              {FARM_CONFIG.pillars.join('  •  ')}
            </p>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs font-semibold tracking-[0.2em] text-beige uppercase">
              Farm Divisions
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-cream/80">
              {DIVISIONS.map((division) => (
                <li key={division.id}>
                  <a
                    href="#divisions"
                    onClick={() => onSelectDivision?.(division.category)}
                    className="transition hover:text-leaf-soft"
                  >
                    {division.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-sans text-xs font-semibold tracking-[0.2em] text-beige uppercase">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-cream/80">
              <li>
                <a href="#about" className="transition hover:text-leaf-soft">
                  About Us
                </a>
              </li>
              <li>
                <a href="#founders" className="transition hover:text-leaf-soft">
                  Founders
                </a>
              </li>
              <li>
                <a href="#technology" className="transition hover:text-leaf-soft">
                  Technology
                </a>
              </li>
              <li>
                <a href="#gallery" className="transition hover:text-leaf-soft">
                  Gallery
                </a>
              </li>
              <li>
                <a href="#products" className="transition hover:text-leaf-soft">
                  Products &amp; Services
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-sans text-xs font-semibold tracking-[0.2em] text-beige uppercase">
              Connect
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-cream/80">
              <li>
                <a
                  href={buildWhatsAppUrl('Hello REDDY FARM!')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition hover:text-leaf-soft"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  WhatsApp
                </a>
              </li>
              <li>
                <a href="#contact" className="transition hover:text-leaf-soft">
                  Enquiry Form
                </a>
              </li>
              {FARM_CONFIG.socials.instagram && (
                <li>
                  <a
                    href={FARM_CONFIG.socials.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition hover:text-leaf-soft"
                  >
                    Instagram
                  </a>
                </li>
              )}
              {FARM_CONFIG.socials.facebook && (
                <li>
                  <a
                    href={FARM_CONFIG.socials.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition hover:text-leaf-soft"
                  >
                    Facebook
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 text-xs text-cream/70 sm:flex-row">
          <p>
            &copy; {year} {FARM_CONFIG.brandName}. All rights reserved.
          </p>
          <a
            href="#home"
            className="inline-flex items-center gap-1.5 rounded-full border border-cream/25 px-4 py-1.5 text-cream/85 transition hover:bg-cream/10 hover:text-cream"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  )
}
