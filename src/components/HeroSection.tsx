import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { ArrowRight, ShieldCheck, Sprout, Tractor, Wheat } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { FARM_CONFIG } from '@/data/farmData'

const HIGHLIGHTS = [
  { icon: Sprout, label: '5 Integrated Divisions', sub: 'One family brand' },
  { icon: ShieldCheck, label: 'Family-Owned', sub: 'Built on trust & care' },
  { icon: Wheat, label: 'Livestock & Produce', sub: 'Goats, cane & tomatoes' },
  { icon: Tractor, label: 'Modern Machinery', sub: 'Efficient field ops' },
]

export function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  // Subtle parallax depth inside the inset panoramic frame
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '12%'])
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.09])

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-forest-deep px-4 pb-20 pt-24 text-cream sm:px-8 sm:pb-12 sm:pt-28"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center">
        <div className="relative flex min-h-[520px] items-center justify-center overflow-hidden rounded-[2rem] border border-beige/28 shadow-[var(--shadow-elevated)] sm:rounded-[2.25rem] lg:min-h-[66vh]">
          <motion.img
            style={{ y: bgY, scale: bgScale }}
            src="/images/hero-farm.jpg"
            alt="Aerial golden hour view of REDDY FARM sugarcane fields"
            width={1344}
            height={756}
            className="absolute inset-0 h-full w-full object-cover will-change-transform"
            fetchPriority="high"
          />
          {/* Balanced warm dusk scrim matching the golden-hour photograph */}
          <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/92 via-forest-deep/52 to-harvest-deep/38" />

          <div className="relative z-10 flex w-full flex-col items-center justify-center px-5 py-12 text-center sm:px-10 sm:py-16 lg:px-12 lg:py-20">
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: 'easeOut' }}
              className="inline-flex max-w-full flex-wrap items-center justify-center gap-x-2 gap-y-1 rounded-full border border-beige/35 bg-forest-deep/65 px-4 py-1.5 text-[10px] font-semibold tracking-[0.18em] text-beige uppercase backdrop-blur-md sm:text-[11px] sm:tracking-[0.22em]"
            >
              {FARM_CONFIG.pillars.join('  •  ')}
            </motion.span>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: 'easeOut' }}
              className="mt-7"
            >
              <span className="block font-sans text-xs font-medium tracking-[0.34em] text-cream/85 uppercase sm:text-sm">
                Welcome to
              </span>
              <h1 className="mt-2 font-display text-[clamp(3.1rem,7.2vw,6rem)] font-bold leading-[0.98] tracking-[0.03em] uppercase">
                <span className="text-cream">Reddy</span>{' '}
                <span className="text-beige">Farm</span>
              </h1>
            </motion.div>

            {/* Minimal warm beige horizon rule */}
            <motion.div
              initial={{ opacity: 0, scaleX: 0.6 }}
              animate={{ opacity: 1, scaleX: 1 }}
              transition={{ duration: 0.5, delay: 0.14, ease: 'easeOut' }}
              aria-hidden="true"
              className="my-5 flex items-center gap-3"
            >
              <span className="h-px w-14 bg-beige/60 sm:w-20" />
              <span className="h-1.5 w-1.5 rounded-full bg-beige" />
              <span className="h-px w-14 bg-beige/60 sm:w-20" />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.18, ease: 'easeOut' }}
              className="font-sans text-base font-medium tracking-[0.04em] text-beige sm:text-xl"
            >
              {FARM_CONFIG.tagline}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25, ease: 'easeOut' }}
              className="mt-4 max-w-2xl text-sm leading-relaxed text-cream/88 sm:text-base"
            >
              Quality farming, healthy goats, sugarcane, fresh tomatoes, seasonal crops, and modern
              agro services — grown together under one family brand.
            </motion.p>

            {/* Clean symmetric 2-button CTA row */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.16, ease: 'easeOut' }}
              className="mt-8 flex flex-wrap items-center justify-center gap-4"
            >
              <Button
                asChild
                size="lg"
                variant="cream"
                className="font-semibold text-forest-deep shadow-lg transition-all hover:-translate-y-0.5 hover:bg-beige active:translate-y-0"
              >
                <a href="#divisions">
                  Explore Our Farm
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outlineLight"
                className="border-cream/55 bg-forest-deep/50 text-cream transition-all hover:-translate-y-0.5 hover:border-beige hover:bg-forest-deep/75 active:translate-y-0"
              >
                <a href="#contact">Contact Us</a>
              </Button>
            </motion.div>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {HIGHLIGHTS.map((item) => {
            const Icon = item.icon
            return (
              <div
                key={item.label}
                className="flex items-center gap-3.5 rounded-2xl border border-beige/18 bg-forest/80 px-4 py-3.5 transition-colors hover:border-beige/38"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-beige/20 bg-forest-deep/70 text-beige">
                  <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-cream sm:text-sm">{item.label}</p>
                  <p className="text-[11px] text-beige/82">{item.sub}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
