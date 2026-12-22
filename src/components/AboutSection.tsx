import { motion } from 'motion/react'
import { Cpu, ShieldCheck, Sprout, SunMedium } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { CORE_VALUES, JOURNEY_STEPS } from '@/data/farmData'

const ICON_MAP = {
  sprout: Sprout,
  shield: ShieldCheck,
  sun: SunMedium,
  cpu: Cpu,
}

export function AboutSection() {
  return (
    <section id="about" className="relative overflow-hidden bg-cream py-24 sm:py-32 earth-grain">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Top editorial split */}
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
            className="relative lg:col-span-6"
          >
            <div className="overflow-hidden rounded-[2rem] border border-beige-deep/70 bg-beige/40 p-2.5 shadow-[var(--shadow-card)]">
              <div className="aspect-[4/3] overflow-hidden rounded-[1.5rem]">
                <img
                  src="/images/about-roots.jpg"
                  alt="Restored family heritage photograph of REDDY FARM with decorated bullocks"
                  width={1152}
                  height={864}
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition duration-700 hover:scale-[1.03]"
                  onError={(e) => {
                    e.currentTarget.src = '/images/farm-heritage-memory.jpg'
                  }}
                />
              </div>
            </div>

            {/* Grounded earthy callout bar below photo so no person is covered */}
            <div className="mt-4 flex flex-col justify-between gap-2 rounded-2xl border border-beige-deep bg-forest px-5 py-4 text-cream shadow-[var(--shadow-soft)] sm:flex-row sm:items-center">
              <p className="shrink-0 text-[11px] font-semibold tracking-[0.2em] text-beige uppercase">
                Our Simple Goal
              </p>
              <p className="font-display text-base leading-snug text-cream sm:text-right sm:text-lg">
                Quality produce, healthy livestock, and stronger modern agriculture.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
            className="lg:col-span-6"
          >
            <Badge variant="harvest" className="uppercase tracking-[0.18em] text-[11px]">
              About Reddy Farm
            </Badge>
            <h2 className="mt-5 text-balance font-display text-4xl font-semibold leading-[1.06] text-forest-deep sm:text-5xl">
              Our Story, <span className="text-harvest">Our Roots.</span>
            </h2>
            <p className="mt-6 text-base leading-relaxed text-muted-foreground sm:text-lg">
              REDDY FARM is a family-owned agricultural enterprise built on hard work, dedication,
              and a genuine passion for farming. What began with a vision to make agriculture
              productive and sustainable has grown into a multi-division farming operation.
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Our farm brings together livestock management, crop cultivation, and modern
              agricultural machinery under one roof. We believe in combining traditional farming
              knowledge with evolving practices to create stronger, more dependable opportunities
              for the future.
            </p>

            {/* Vision & Mission strip */}
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-beige-deep/80 bg-cream-pure p-5">
                <p className="text-xs font-semibold tracking-[0.16em] text-leaf-dark uppercase">
                  Our Mission
                </p>
                <p className="mt-2 text-sm leading-relaxed text-forest-deep/85">
                  Deliver honest, quality produce and well-cared-for livestock while continuously
                  improving how we farm every season.
                </p>
              </div>
              <div className="rounded-2xl border border-beige-deep/80 bg-beige/45 p-5">
                <p className="text-xs font-semibold tracking-[0.16em] text-harvest uppercase">
                  Our Vision
                </p>
                <p className="mt-2 text-sm leading-relaxed text-forest-deep/85">
                  Grow REDDY FARM into a trusted modern agricultural brand that honours its family
                  roots and serves tomorrow&apos;s demand.
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Core Values Grid */}
        <div className="mt-24 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CORE_VALUES.map((value, idx) => {
            const Icon = ICON_MAP[value.icon]
            return (
              <motion.article
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="group rounded-2xl border border-beige-deep/75 bg-cream-pure p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-leaf/45 hover:shadow-[var(--shadow-soft)]"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-forest/8 text-forest transition-colors group-hover:bg-forest group-hover:text-cream">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-display text-2xl font-semibold text-forest-deep">
                  {value.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {value.description}
                </p>
              </motion.article>
            )
          })}
        </div>

        {/* Farm Journey Timeline — editorial hairline rhythm */}
        <div className="mt-24 border-t border-beige-deep pt-14">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-harvest uppercase">
                Farm Journey
              </p>
              <h3 className="mt-2 font-display text-3xl font-semibold text-forest-deep sm:text-4xl">
                Growing Step by Step
              </h3>
            </div>
            <p className="max-w-md text-pretty text-sm text-muted-foreground">
              Steady expansion from hands-on family cultivation into an integrated, multi-division
              agricultural enterprise.
            </p>
          </div>

          <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {JOURNEY_STEPS.map((step, index) => (
              <div key={step.phase} className="border-t border-beige-deep/90 pt-6">
                <div className="flex items-center gap-3">
                  <span className="font-display text-2xl font-bold text-leaf-dark tabular-nums">
                    0{index + 1}
                  </span>
                  <span className="text-[11px] font-semibold tracking-[0.18em] text-harvest uppercase">
                    {step.phase}
                  </span>
                </div>
                <h4 className="mt-3 font-display text-2xl font-semibold text-forest-deep">
                  {step.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
