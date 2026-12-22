import { motion } from 'motion/react'
import { ArrowUpRight, Quote, Sprout } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { FOUNDERS } from '@/data/farmData'

export function FoundersSection() {
  return (
    <section
      id="founders"
      className="relative overflow-hidden border-y border-beige-deep/75 bg-beige/65 py-24 sm:py-32"
    >
      {/* Subtle decorative rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full border border-harvest/12"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full border border-forest/10"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <Badge variant="beige" className="uppercase tracking-[0.18em] text-[11px] bg-cream-pure/80">
            Meet Our Founders
          </Badge>
          <h2 className="mt-5 font-display text-4xl font-semibold leading-[1.08] text-forest-deep sm:text-5xl">
            The People Behind <span className="italic text-harvest">REDDY FARM</span>
          </h2>
          <p className="mt-5 text-base leading-relaxed text-forest-deep/80 sm:text-lg">
            REDDY FARM is built on the shared vision, dedication, and hard work of two founders
            who believe in the enduring value of agriculture and the opportunities it creates.
            Together they oversee livestock care, crop cultivation, machinery management, and
            long-term expansion.
          </p>
        </div>

        {/* Founder Cards */}
        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          {FOUNDERS.map((founder, idx) => (
            <motion.article
              key={founder.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: idx * 0.12 }}
              className="group overflow-hidden rounded-[2rem] border border-beige-deep bg-cream-pure shadow-[var(--shadow-card)] transition-shadow duration-300 hover:shadow-[var(--shadow-elevated)]"
            >
              <div className="grid h-full sm:grid-cols-12">
                <div className="relative aspect-[3/4] overflow-hidden bg-forest/10 sm:col-span-5 sm:aspect-auto sm:min-h-[380px]">
                  <img
                    src={founder.image}
                    alt={founder.imageAlt}
                    className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-105"
                    onError={(e) => {
                      e.currentTarget.src = '/images/sugarcane-field.jpg'
                    }}
                  />
                  <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-forest-deep/65 to-transparent" />
                  <span className="absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-full bg-cream/90 px-2.5 py-1 text-[10px] font-semibold tracking-wider text-forest-deep uppercase">
                    <Sprout className="h-3 w-3 text-leaf-dark" aria-hidden="true" />
                    Co-Founder
                  </span>
                </div>

                <div className="flex flex-col justify-between p-6 sm:col-span-7 sm:p-8">
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.2em] text-harvest uppercase">
                      {founder.role}
                    </p>
                    <h3 className="mt-2 font-display text-3xl font-semibold text-forest-deep">
                      {founder.name}
                    </h3>
                    {founder.alsoKnownAs && (
                      <p className="mt-1 text-xs font-medium tracking-wide text-harvest/90">
                        ({founder.alsoKnownAs})
                      </p>
                    )}
                    <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                      {founder.shortBio}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {founder.focusAreas.map((area) => (
                        <span
                          key={area}
                          className="rounded-full border border-beige-deep bg-cream px-3 py-1 text-xs font-medium text-forest-deep/85"
                        >
                          {area}
                        </span>
                      ))}
                    </div>
                  </div>

                  <blockquote className="mt-6 border-t border-beige-deep/70 pt-5">
                    <Quote className="h-4 w-4 text-harvest/60" aria-hidden="true" />
                    <p className="mt-1.5 font-display text-lg italic leading-snug text-forest-deep/90">
                      &ldquo;{founder.quote}&rdquo;
                    </p>
                  </blockquote>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Shared Vision Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mt-12 flex flex-col items-start justify-between gap-6 rounded-[2rem] bg-forest p-8 text-cream shadow-[var(--shadow-card)] sm:flex-row sm:items-center sm:p-10 forest-grain"
        >
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold tracking-[0.22em] text-leaf-soft uppercase">
              Shared Vision — Next 5 to 10 Years
            </p>
            <h3 className="mt-2 font-display text-2xl font-semibold leading-snug sm:text-3xl">
              To build a farming enterprise that respects its roots while embracing the future of
              modern agriculture.
            </h3>
          </div>
          <a
            href="#divisions"
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-cream/30 bg-cream/10 px-6 py-3 text-sm font-semibold text-cream transition hover:bg-cream hover:text-forest-deep"
          >
            See Our Divisions
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
