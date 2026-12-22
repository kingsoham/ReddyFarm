import { motion } from 'motion/react'
import { MessageCircle } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { PRODUCTS_SERVICES, buildWhatsAppUrl } from '@/data/farmData'

export function ProductsSection() {
  return (
    <section id="products" className="bg-cream py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <Badge variant="default" className="uppercase tracking-[0.18em] text-[11px]">
            Our Products &amp; Services
          </Badge>
          <h2 className="mt-5 font-display text-4xl font-semibold leading-[1.08] text-forest-deep sm:text-5xl">
            Direct Farm <span className="text-leaf-dark">Enquiries.</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            Reach out directly on WhatsApp for livestock availability, seasonal harvests, or
            machinery scheduling. Offerings are subject to seasonal readiness and current farm
            schedule.
          </p>
        </div>

        {/* Clean enterprise table-card layout */}
        <div className="mt-14 overflow-hidden rounded-[2rem] border border-beige-deep/85 bg-cream-pure shadow-[var(--shadow-card)]">
          <div className="hidden grid-cols-12 border-b border-beige-deep/70 bg-beige/45 px-7 py-4 text-[11px] font-semibold tracking-[0.18em] text-harvest-deep uppercase md:grid">
            <div className="col-span-3">Category</div>
            <div className="col-span-4">What You Can Enquire About</div>
            <div className="col-span-2">Status</div>
            <div className="col-span-3 text-right">Direct Contact</div>
          </div>

          <div className="divide-y divide-beige-deep/65">
            {PRODUCTS_SERVICES.map((row, idx) => (
              <motion.div
                key={row.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="grid items-center gap-4 p-6 transition-colors hover:bg-cream/85 md:grid-cols-12 md:px-7 md:py-6"
              >
                <div className="md:col-span-3">
                  <p className="text-[11px] font-semibold tracking-[0.18em] text-harvest uppercase">
                    {row.category}
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-semibold text-forest-deep">
                    {row.title}
                  </h3>
                </div>

                <div className="md:col-span-4">
                  <p className="text-sm leading-relaxed text-muted-foreground">{row.description}</p>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {row.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-full bg-beige/50 px-2.5 py-0.5 text-[11px] font-medium text-forest-deep/85"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="md:col-span-2">
                  <Badge
                    variant={
                      row.availability === 'Available'
                        ? 'leaf'
                        : row.availability === 'Seasonal'
                          ? 'harvest'
                          : 'default'
                    }
                  >
                    {row.availability}
                  </Badge>
                </div>

                <div className="md:col-span-3 md:flex md:justify-end">
                  <Button asChild variant="default" size="sm" className="w-full md:w-auto">
                    <a
                      href={buildWhatsAppUrl(row.whatsappMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      WhatsApp Enquiry
                    </a>
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
