import { useEffect, useState } from 'react'
import { Menu, MessageCircle, X } from 'lucide-react'
import { BrandLogo } from '@/components/BrandLogo'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { buildWhatsAppUrl } from '@/data/farmData'
import { cn } from '@/lib/utils'

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Founders', href: '#founders' },
  { label: 'Divisions', href: '#divisions' },
  { label: 'Technology', href: '#technology' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Products', href: '#products' },
  { label: 'Contact', href: '#contact' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [activeHref, setActiveHref] = useState('#home')
  const [menuOpen, setMenuOpen] = useState(false)
  const useDark = scrolled

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = NAV_LINKS.map((link) => document.querySelector(link.href)).filter(
      (el): el is Element => el !== null,
    )
    if (!sections.length || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible?.target.id) {
          setActiveHref(`#${visible.target.id}`)
        }
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const whatsappHref = buildWhatsAppUrl(
    'Hello REDDY FARM! I visited your website and would like to make an enquiry.',
  )

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-40 transition-all duration-300',
        useDark
          ? 'border-b border-beige-deep/60 bg-cream/94 py-3 shadow-sm backdrop-blur-md'
          : 'bg-gradient-to-b from-forest-deep/75 via-forest-deep/35 to-transparent py-5',
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
        <a href="#home" aria-label="REDDY FARM Home" className="shrink-0">
          <BrandLogo tone={useDark ? 'dark' : 'light'} />
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => {
            const isActive = activeHref === link.href
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'true' : undefined}
                className={cn(
                  'rounded-full px-3.5 py-2 text-sm font-medium transition-colors',
                  useDark
                    ? isActive
                      ? 'bg-forest/10 text-forest-deep font-semibold'
                      : 'text-forest-deep/80 hover:bg-beige/60 hover:text-forest-deep'
                    : isActive
                      ? 'bg-cream/20 text-cream font-semibold'
                      : 'text-cream/88 hover:bg-cream/15 hover:text-cream',
                )}
              >
                {link.label}
              </a>
            )
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Button
            asChild
            size="sm"
            variant={useDark ? 'default' : 'outlineLight'}
            className={cn(
              'gap-1.5',
              !useDark &&
                'border-beige/45 bg-forest-deep/35 text-cream hover:border-beige hover:bg-beige hover:text-forest-deep',
            )}
          >
            <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              WhatsApp
            </a>
          </Button>
        </div>

        {/* Mobile navigation trigger */}
        <Dialog open={menuOpen} onOpenChange={setMenuOpen}>
          <DialogTrigger asChild>
            <button
              type="button"
              aria-label="Open navigation menu"
              className={cn(
                'inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors lg:hidden cursor-pointer',
                useDark
                  ? 'border-forest/20 bg-cream-pure text-forest hover:bg-beige/60'
                  : 'border-cream/35 bg-forest-deep/40 text-cream backdrop-blur-sm hover:bg-cream/20',
              )}
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </DialogTrigger>
          <DialogContent
            hideClose
            className="top-4 max-w-sm translate-y-0 border-beige-deep/70 bg-cream p-6"
          >
            <div className="flex items-center justify-between border-b border-beige-deep/60 pb-4">
              <BrandLogo tone="dark" showSubtitle={false} />
              <DialogClose asChild>
                <button
                  type="button"
                  aria-label="Close navigation menu"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-forest/15 bg-cream-pure text-forest hover:bg-forest hover:text-cream cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </DialogClose>
            </div>
            <DialogTitle className="sr-only">Navigation Menu</DialogTitle>
            <DialogDescription className="sr-only">
              Jump to sections on the REDDY FARM website.
            </DialogDescription>
            <nav className="mt-4 flex flex-col gap-1" aria-label="Mobile navigation">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-xl px-4 py-3 text-base font-medium text-forest-deep transition hover:bg-beige/60"
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <div className="mt-5 border-t border-beige-deep/60 pt-5">
              <Button asChild className="w-full" variant="default">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMenuOpen(false)}
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Enquire on WhatsApp
                </a>
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </header>
  )
}
