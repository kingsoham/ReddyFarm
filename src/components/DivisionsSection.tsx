import { motion } from 'motion/react'
import { Check, MessageCircle } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { DIVISIONS, buildWhatsAppUrl, type FarmDivision } from '@/data/farmData'
import { cn } from '@/lib/utils'

const FILTERS: Array<{ id: 'all' | FarmDivision['category']; label: string }> = [
  { id: 'all', label: 'All Divisions' },
  { id: 'livestock', label: 'Livestock' },
  { id: 'crops', label: 'Crops' },
  { id: 'produce', label: 'Fresh Produce' },
  { id: 'services', label: 'Agro Services' },
]

interface DivisionsSectionProps {
  activeFilter: 'all' | FarmDivision['category']
  onFilterChange: (filter: 'all' | FarmDivision['category']) => void
}

export function DivisionsSection({ activeFilter, onFilterChange }: DivisionsSectionProps) {
  const filtered =
    activeFilter === 'all'
      ? DIVISIONS
      : DIVISIONS.filter((division) => division.category === activeFilter)

  return (
    <section id="divisions" className="bg-cream py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <Badge variant="leaf" className="uppercase tracking-[0.18em] text-[11px]">
              Our Farm Divisions
            </Badge>
            <h2 className="mt-5 font-display text-4xl font-semibold leading-[1.06] text-forest-deep sm:text-5xl">
              Five Divisions. <span className="text-leaf-dark">One Family Identity.</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              Each division runs with focused care under the REDDY FARM banner — goats, sugarcane,
              fresh tomatoes, rotating seasonal crops, and reliable machinery support.
            </p>
          </div>

          {/* Single-line sliding pill filter bar */}
          <div
            role="tablist"
            aria-label="Filter farm divisions"
            className="flex shrink-0 flex-wrap items-center gap-1 rounded-full border border-beige-deep/80 bg-cream-pure p-1.5 shadow-sm sm:flex-nowrap"
          >
            {FILTERS.map((filter) => {
              const isSelected = activeFilter === filter.id
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onFilterChange(filter.id)}
                  className={cn(
                    'relative whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-semibold tracking-wide transition-colors cursor-pointer',
                    isSelected ? 'text-cream' : 'text-forest-deep/80 hover:text-forest-deep',
                  )}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="divisionsActivePill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-forest shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{filter.label}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Locked Bento Grid: Featured card + photo grid */}
        <div className="mt-14 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((division, idx) => {
            const isHeroSpan = activeFilter === 'all' && idx === 0
            return (
              <motion.article
                key={division.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className={cn(
                  'group flex flex-col overflow-hidden rounded-[2rem] border border-beige-deep/85 bg-cream-pure shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-leaf/40 hover:shadow-[var(--shadow-card)]',
                  isHeroSpan && 'md:col-span-2 lg:col-span-2 lg:grid lg:grid-cols-12',
                )}
              >
                <div
                  className={cn(
                    'relative aspect-[4/3] overflow-hidden bg-beige/40',
                    isHeroSpan && 'lg:col-span-7 lg:aspect-auto lg:min-h-[340px]',
                  )}
                >
                  <img
                    src={division.image}
                    alt={division.imageAlt}
                    width={1152}
                    height={864}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/65 via-transparent to-transparent" />
                  <span className="absolute left-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-cream/95 font-display text-lg font-bold tabular-nums text-forest-deep shadow-sm">
                    {division.number}
                  </span>
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2">
                    <Badge
                      variant={
                        division.availabilityTone === 'leaf'
                          ? 'leaf'
                          : division.availabilityTone === 'harvest'
                            ? 'harvest'
                            : 'forest'
                      }
                      className="border-cream/30 bg-forest-deep/80 text-cream backdrop-blur-md"
                    >
                      <span
                        className={cn(
                          'h-1.5 w-1.5 rounded-full',
                          division.availabilityTone === 'leaf'
                            ? 'bg-leaf-soft'
                            : division.availabilityTone === 'harvest'
                              ? 'bg-beige'
                              : 'bg-cream',
                        )}
                        aria-hidden="true"
                      />
                      {division.availability}
                    </Badge>
                  </div>
                </div>

                <div
                  className={cn(
                    'flex flex-1 flex-col justify-between p-6 sm:p-7',
                    isHeroSpan && 'lg:col-span-5 lg:p-8',
                  )}
                >
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.2em] text-harvest uppercase">
                      {division.subtitle}
                    </p>
                    <h3 className="mt-2 font-display text-2xl font-bold tracking-wide text-forest-deep sm:text-3xl">
                      {division.name}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {division.description}
                    </p>

                    <ul className="mt-5 space-y-2">
                      {division.offerings.map((offering) => (
                        <li
                          key={offering}
                          className="flex items-center gap-2.5 text-sm text-forest-deep/90"
                        >
                          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-leaf/15 text-leaf-dark">
                            <Check className="h-3 w-3" aria-hidden="true" />
                          </span>
                          {offering}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 border-t border-beige-deep/60 pt-5">
                    <Button
                      asChild
                      variant="outline"
                      size="sm"
                      className="w-full justify-center group-hover:border-forest group-hover:bg-forest group-hover:text-cream"
                    >
                      <a
                        href={buildWhatsAppUrl(division.whatsappMessage)}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        Enquire on WhatsApp
                      </a>
                    </Button>
                  </div>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
