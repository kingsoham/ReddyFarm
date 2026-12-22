import { useState } from 'react'
import { motion } from 'motion/react'
import { Droplets, HeartPulse, Layers, SprayCan, Tractor } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { EQUIPMENT_LIST, type EquipmentItem } from '@/data/farmData'
import { cn } from '@/lib/utils'

const ICON_MAP = {
  tractor: Tractor,
  layers: Layers,
  droplets: Droplets,
  spray: SprayCan,
  heart: HeartPulse,
}

const CATEGORIES: Array<'All' | EquipmentItem['category']> = [
  'All',
  'Machinery',
  'Cultivation',
  'Irrigation',
  'Livestock',
]

export function TechnologySection() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | EquipmentItem['category']>('All')

  const items =
    selectedCategory === 'All'
      ? EQUIPMENT_LIST
      : EQUIPMENT_LIST.filter((item) => item.category === selectedCategory)

  return (
    <section
      id="technology"
      className="relative overflow-hidden border-y border-forest-mid bg-forest py-24 text-cream sm:py-32 forest-grain"
    >
      {/* Subtle architectural hairline frame instead of decorative blur blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-beige/35 to-transparent"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Badge variant="light" className="uppercase tracking-[0.18em] text-[11px]">
              Modern Farming &amp; Technology
            </Badge>
            <h2 className="mt-5 text-balance font-display text-4xl font-semibold leading-[1.06] text-cream sm:text-5xl">
              Modern Tools. <span className="text-beige">Smarter Farming.</span>
            </h2>
            <p className="mt-5 max-w-2xl text-pretty text-base leading-relaxed text-cream/85 sm:text-lg">
              At REDDY FARM, agriculture grows stronger when experience meets innovation. We
              continuously improve our operations through dependable machinery, precision
              irrigation, efficient land preparation, and modern livestock care.
            </p>
          </div>

          <div
            className="flex flex-wrap gap-1.5 rounded-full border border-cream/20 bg-forest-deep/50 p-1.5 lg:col-span-5 lg:justify-self-end"
            role="tablist"
            aria-label="Filter equipment category"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={cn(
                    'relative rounded-full px-3.5 py-1.5 text-xs font-semibold tracking-wide transition-colors cursor-pointer',
                    active ? 'text-forest-deep' : 'text-cream/88 hover:text-cream',
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="techActivePill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-beige shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Balanced 2-row editorial bento grid for 5 equipment cards (no orphan gap) */}
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item, idx) => {
            const Icon = ICON_MAP[item.iconName]
            const isFeatured = selectedCategory === 'All' && idx === 0

            return (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className={cn(
                  'group flex flex-col overflow-hidden rounded-[1.75rem] border border-cream/18 bg-forest-deep/70 transition-colors duration-300 hover:border-leaf-soft/55',
                  isFeatured && 'md:col-span-2 lg:col-span-2 lg:grid lg:grid-cols-12',
                )}
              >
                {item.image && (
                  <div
                    className={cn(
                      'relative aspect-[16/10] overflow-hidden bg-forest-deep',
                      isFeatured && 'lg:col-span-7 lg:aspect-auto lg:min-h-[320px]',
                    )}
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      width={1152}
                      height={864}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/85 via-forest-deep/15 to-transparent" />
                    <span className="absolute bottom-3.5 left-4 rounded-full border border-cream/25 bg-forest-deep/80 px-3 py-1 text-[10px] font-semibold tracking-[0.16em] text-beige uppercase backdrop-blur-sm">
                      {item.status}
                    </span>
                  </div>
                )}

                <div
                  className={cn(
                    'flex flex-1 flex-col p-6',
                    isFeatured && 'lg:col-span-5 lg:justify-between lg:p-8',
                  )}
                >
                  <div>
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-leaf-soft/35 bg-leaf/20 text-leaf-soft">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>

                    <p className="mt-5 text-[11px] font-semibold tracking-[0.2em] text-leaf-soft uppercase">
                      {item.category}
                    </p>
                    <h3
                      className={cn(
                        'mt-1.5 font-display font-semibold text-cream',
                        isFeatured ? 'text-3xl' : 'text-2xl',
                      )}
                    >
                      {item.name}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-cream/82">{item.summary}</p>
                  </div>

                  <div className="mt-auto flex flex-wrap gap-2 border-t border-cream/10 pt-5">
                    {item.uses.map((use) => (
                      <span
                        key={use}
                        className="rounded-full border border-beige/25 bg-beige/10 px-2.5 py-1 text-[11px] font-medium text-beige"
                      >
                        {use}
                      </span>
                    ))}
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
