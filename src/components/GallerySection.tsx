import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import {
  ArrowRight,
  Award,
  CalendarClock,
  Camera,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Expand,
  GraduationCap,
  MessageCircle,
  Sprout,
  SunMedium,
  Tractor,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  FARM_UPDATES,
  GALLERY_ITEMS,
  SEASONAL_SNAPSHOT,
  buildWhatsAppUrl,
  type FarmUpdate,
  type GalleryItem,
} from '@/data/farmData'
import { cn } from '@/lib/utils'

const UPDATE_ICONS: Record<FarmUpdate['icon'], typeof Sprout> = {
  livestock: Sprout,
  produce: SunMedium,
  services: Tractor,
}

const GALLERY_FILTERS: Array<'All' | GalleryItem['category']> = [
  'All',
  'Awards',
  'Farm Photos',
  'Certificates',
]

function getPlaceholderIcon(category: GalleryItem['category']) {
  if (category === 'Certificates') return GraduationCap
  if (category === 'Awards') return Award
  return Camera
}

const INITIAL_VISIBLE = 8

export function GallerySection() {
  const [filter, setFilter] = useState<'All' | GalleryItem['category']>('All')
  const [showAll, setShowAll] = useState(false)
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  const filtered =
    filter === 'All' ? GALLERY_ITEMS : GALLERY_ITEMS.filter((item) => item.category === filter)

  const hasMore = filtered.length > INITIAL_VISIBLE
  const visibleItems = showAll ? filtered : filtered.slice(0, INITIAL_VISIBLE)
  const hiddenCount = filtered.length - visibleItems.length

  // Lightbox cycles through all real uploaded photos in the active filter
  const photoItems = filtered.filter((item): item is GalleryItem & { image: string } =>
    Boolean(item.image),
  )

  const activePhoto = lightboxIndex !== null ? photoItems[lightboxIndex] : null

  const showPrev = () => {
    if (photoItems.length === 0) return
    setLightboxIndex((prev) => (prev === null ? null : (prev - 1 + photoItems.length) % photoItems.length))
  }

  const showNext = () => {
    if (photoItems.length === 0) return
    setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % photoItems.length))
  }

  useEffect(() => {
    if (lightboxIndex === null || photoItems.length === 0) return
    const total = photoItems.length
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) => (prev === null ? null : (prev - 1 + total) % total))
      }
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % total))
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [lightboxIndex, photoItems.length])

  return (
    <section id="gallery" className="bg-cream-warm/65 py-24 sm:py-32 earth-grain">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <Badge variant="beige" className="uppercase tracking-[0.18em] text-[11px]">
              Gallery, Training &amp; Awards
            </Badge>
            <h2 className="mt-5 text-balance font-display text-4xl font-semibold leading-[1.06] text-forest-deep sm:text-5xl">
              Training, <span className="text-harvest">Awards &amp; Farm Life.</span>
            </h2>
            <p className="mt-4 text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
              Official livestock training certificates, recognition, and authentic photographs from
              our farm in Satala.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter gallery items"
            className="flex flex-wrap gap-1.5 rounded-full border border-beige-deep/80 bg-cream-pure p-1.5 shadow-sm"
          >
            {GALLERY_FILTERS.map((cat) => {
              const selected = filter === cat
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => {
                    setFilter(cat)
                    setShowAll(false)
                    setLightboxIndex(null)
                  }}
                  className={cn(
                    'relative whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-semibold tracking-wide transition-colors cursor-pointer',
                    selected ? 'text-cream' : 'text-forest-deep/80 hover:text-forest-deep',
                  )}
                >
                  {selected && (
                    <motion.span
                      layoutId="galleryActivePill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-forest shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Real Certificates, Awards & Farm Moments — 4 in a Row on Desktop */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {visibleItems.map((item, idx) => {
            if (item.image) {
              const photoIdx = photoItems.findIndex((p) => p.id === item.id)
              const isDocumentOrAward =
                item.category === 'Certificates' || item.category === 'Awards'
              return (
                <motion.button
                  key={item.id}
                  type="button"
                  layout
                  initial={{ opacity: 0, scale: 0.98 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: idx * 0.04 }}
                  onClick={() => setLightboxIndex(photoIdx)}
                  className="group flex flex-col overflow-hidden rounded-[1.75rem] border border-beige-deep/80 bg-cream-pure text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-leaf/45 hover:shadow-[var(--shadow-card)] focus:outline-none focus:ring-2 focus:ring-leaf cursor-pointer"
                  aria-label={`Open ${item.category === 'Awards' ? 'award' : item.category === 'Certificates' ? 'certificate' : 'photo'}: ${item.title}`}
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-cream">
                    <img
                      src={item.image}
                      alt={item.alt}
                      width={isDocumentOrAward ? 1152 : 864}
                      height={isDocumentOrAward ? 864 : 1152}
                      className={cn(
                        'h-full w-full transition duration-700 group-hover:scale-[1.03]',
                        isDocumentOrAward ? 'object-contain p-2' : 'object-cover',
                      )}
                      loading="lazy"
                    />
                    <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full border border-cream/30 bg-forest-deep/70 text-cream opacity-0 backdrop-blur-sm transition group-hover:opacity-100">
                      <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-4">
                    <span className="text-[10px] font-semibold tracking-[0.18em] text-harvest uppercase">
                      {item.category}
                      {item.yearOrTag ? ` · ${item.yearOrTag}` : ''}
                    </span>
                    <p className="mt-1.5 font-display text-lg font-bold leading-snug text-forest-deep">
                      {item.title}
                    </p>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                      {item.caption}
                    </p>
                  </div>
                </motion.button>
              )
            }

            const Icon = getPlaceholderIcon(item.category)
            return (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.04 }}
                className="flex h-full min-h-[280px] flex-col items-center justify-center rounded-[1.75rem] border border-dashed border-harvest/35 bg-cream-pure/85 p-5 text-center transition-colors hover:border-forest/50 hover:bg-cream-pure"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-beige-deep bg-beige/45 text-harvest">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="mt-4 rounded-full bg-beige/60 px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.16em] text-harvest-deep uppercase">
                  {item.category}
                </span>
                <h3 className="mt-2.5 font-display text-xl font-bold text-forest-deep">
                  {item.title}
                </h3>
                <p className="mt-1.5 max-w-[260px] text-xs leading-relaxed text-muted-foreground">
                  {item.caption}
                </p>
                {item.placeholderHint && (
                  <span className="mt-4 text-[11px] font-semibold text-leaf-dark">
                    {item.placeholderHint}
                  </span>
                )}
              </motion.article>
            )
          })}
        </div>

        {/* Show More / Show Less Toggle (appears automatically when more than 8 items exist) */}
        {hasMore && (
          <div className="mt-10 flex justify-center">
            <Button
              type="button"
              variant={showAll ? 'outline' : 'default'}
              size="lg"
              onClick={() => {
                if (showAll) {
                  setShowAll(false)
                  document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth' })
                } else {
                  setShowAll(true)
                }
              }}
              aria-expanded={showAll}
            >
              {showAll ? (
                <>
                  Show Less
                  <ChevronUp className="h-4 w-4" aria-hidden="true" />
                </>
              ) : (
                <>
                  Show More ({hiddenCount} more)
                  <ChevronDown className="h-4 w-4" aria-hidden="true" />
                </>
              )}
            </Button>
          </div>
        )}

        {/* Farm Updates & Seasonal Availability — Structured Status Board */}
        <div className="mt-24 border-t border-beige-deep pt-16">
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div>
              <Badge variant="harvest" className="uppercase tracking-[0.18em] text-[11px]">
                Live Farm Board
              </Badge>
              <h3 className="mt-4 font-display text-3xl font-bold text-forest-deep sm:text-4xl">
                Farm Updates &amp;{' '}
                <span className="text-leaf-dark">Seasonal Availability</span>
              </h3>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                Current openings across livestock, crops, and farm machinery — updated ahead of
                each seasonal cycle.
              </p>
            </div>

            {/* Clean status legend */}
            <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-forest-deep/80">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-leaf" aria-hidden="true" />
                Active
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-harvest" aria-hidden="true" />
                Ongoing
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-forest" aria-hidden="true" />
                Upcoming
              </span>
            </div>
          </div>

          {/* 3 action-oriented status cards */}
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {FARM_UPDATES.map((update, idx) => {
              const Icon = UPDATE_ICONS[update.icon]
              const isActive = update.status === 'Active'
              const isOngoing = update.status === 'Ongoing'

              return (
                <motion.article
                  key={update.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-[1.5rem] border border-beige-deep/90 bg-cream-pure shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-leaf/45 hover:shadow-[var(--shadow-card)]"
                >
                  {/* Top status accent bar */}
                  <div
                    aria-hidden="true"
                    className={cn(
                      'h-1.5 w-full',
                      isActive ? 'bg-leaf' : isOngoing ? 'bg-harvest' : 'bg-forest',
                    )}
                  />

                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <div className="flex items-start justify-between gap-3">
                      <span
                        className={cn(
                          'flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border',
                          isActive
                            ? 'border-leaf/25 bg-leaf/12 text-leaf-dark'
                            : isOngoing
                              ? 'border-harvest/25 bg-harvest/10 text-harvest'
                              : 'border-forest/20 bg-forest/8 text-forest',
                        )}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>

                      <Badge
                        variant={isActive ? 'leaf' : isOngoing ? 'harvest' : 'default'}
                        className="px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider"
                      >
                        <span
                          aria-hidden="true"
                          className={cn(
                            'h-1.5 w-1.5 rounded-full',
                            isActive
                              ? 'bg-leaf animate-pulse'
                              : isOngoing
                                ? 'bg-harvest'
                                : 'bg-forest',
                          )}
                        />
                        {update.status}
                      </Badge>
                    </div>

                    <div className="mt-5 flex items-center gap-2 text-[11px] font-semibold tracking-[0.16em] text-harvest uppercase">
                      <span>{update.tag}</span>
                      <span className="text-beige-deep" aria-hidden="true">
                        •
                      </span>
                      <span className="inline-flex items-center gap-1 text-muted-foreground normal-case tracking-normal font-medium">
                        <CalendarClock className="h-3 w-3" aria-hidden="true" />
                        {update.window}
                      </span>
                    </div>

                    <h4 className="mt-2.5 font-display text-xl font-bold leading-snug text-forest-deep sm:text-2xl">
                      {update.title}
                    </h4>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                      {update.detail}
                    </p>

                    <div className="mt-auto pt-6">
                      <div className="border-t border-beige-deep/65 pt-4">
                        <a
                          href={buildWhatsAppUrl(update.whatsappMessage)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-sm font-semibold text-forest transition-colors group-hover:text-leaf-dark"
                        >
                          <MessageCircle className="h-4 w-4 text-leaf-dark" aria-hidden="true" />
                          <span>{update.actionLabel}</span>
                          <ArrowRight
                            className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                            aria-hidden="true"
                          />
                        </a>
                      </div>
                    </div>
                  </div>
                </motion.article>
              )
            })}
          </div>

          {/* At-a-glance seasonal snapshot bar */}
          <div className="mt-6 flex flex-col justify-between gap-5 rounded-[1.5rem] bg-forest px-6 py-5 text-cream shadow-[var(--shadow-soft)] lg:flex-row lg:items-center lg:px-8">
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:gap-8">
              {SEASONAL_SNAPSHOT.map((item) => (
                <div key={item.id} className="flex flex-col">
                  <span className="text-xs font-medium text-beige/80">{item.name}</span>
                  <span className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-cream">
                    <span
                      aria-hidden="true"
                      className={cn(
                        'h-2 w-2 rounded-full',
                        item.tone === 'leaf'
                          ? 'bg-leaf-soft'
                          : item.tone === 'beige'
                            ? 'bg-beige'
                            : 'bg-cream/80',
                      )}
                    />
                    {item.state}
                  </span>
                </div>
              ))}
            </div>

            <Button asChild size="sm" variant="cream" className="shrink-0 font-semibold">
              <a
                href={buildWhatsAppUrl(
                  'Hello REDDY FARM! Please share current seasonal availability across your farm.',
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                Ask Availability
              </a>
            </Button>
          </div>
        </div>
      </div>

      {/* Lightbox Dialog */}
      <Dialog open={activePhoto !== null} onOpenChange={(open) => !open && setLightboxIndex(null)}>
        <DialogContent className="max-w-4xl overflow-hidden border-beige-deep bg-forest-deep p-0 text-cream">
          {activePhoto && (
            <div>
              <div className="relative flex aspect-[16/10] items-center justify-center bg-forest-deep">
                <img
                  src={activePhoto.image}
                  alt={activePhoto.alt}
                  className="max-h-full max-w-full object-contain"
                />
                {photoItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={showPrev}
                      aria-label="Previous photo"
                      className="absolute left-4 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-cream/30 bg-forest-deep/70 text-cream backdrop-blur-sm transition hover:bg-cream hover:text-forest-deep cursor-pointer"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={showNext}
                      aria-label="Next photo"
                      className="absolute right-4 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-cream/30 bg-forest-deep/70 text-cream backdrop-blur-sm transition hover:bg-cream hover:text-forest-deep cursor-pointer"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>
              <div className="flex flex-col justify-between gap-2 p-6 sm:flex-row sm:items-end">
                <div>
                  <span className="text-[11px] font-semibold tracking-[0.2em] text-beige uppercase">
                    {activePhoto.category}
                  </span>
                  <DialogTitle className="mt-1 text-2xl text-cream">
                    {activePhoto.title}
                  </DialogTitle>
                  <DialogDescription className="mt-1 text-cream/80">
                    {activePhoto.caption}
                  </DialogDescription>
                </div>
                <p className="shrink-0 text-xs text-beige/80">
                  {(lightboxIndex ?? 0) + 1} / {photoItems.length}
                </p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  )
}
