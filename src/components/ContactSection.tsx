import { useState } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import { z } from 'zod'
import {
  CheckCircle2,
  ChevronDown,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input, Label, Textarea } from '@/components/ui/form-fields'
import { FARM_CONFIG, buildWhatsAppUrl } from '@/data/farmData'

const enquirySchema = z.object({
  fullName: z.string().trim().min(2, 'Please enter your full name.'),
  phone: z
    .string()
    .trim()
    .min(8, 'Please enter a valid phone or WhatsApp number.')
    .max(20, 'Phone number looks too long.'),
  category: z.enum([
    'Livestock (Goats)',
    'Sugarcane',
    'Fresh Tomatoes',
    'Seasonal Crops',
    'Tractor & Machinery Services',
    'General Enquiry',
  ]),
  message: z.string().trim().min(10, 'Please share a brief note about your enquiry (10+ chars).'),
})

type EnquiryFormValues = z.infer<typeof enquirySchema>

export function ContactSection() {
  const [preparedUrl, setPreparedUrl] = useState<string | null>(null)
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryFormValues>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      fullName: '',
      phone: '',
      category: 'Livestock (Goats)',
      message: '',
    },
  })

  const onSubmit = (values: EnquiryFormValues) => {
    const whatsappText = [
      `Hello ${FARM_CONFIG.brandName}!`,
      `Name: ${values.fullName}`,
      `Phone: ${values.phone}`,
      `Enquiry: ${values.category}`,
      `Message: ${values.message}`,
    ].join('\n')

    const url = buildWhatsAppUrl(whatsappText)
    setPreparedUrl(url)
    toast.success('Enquiry ready!', {
      description: 'Click below or use the button in the form to send it on WhatsApp.',
      action: {
        label: 'Open WhatsApp',
        onClick: () => window.open(url, '_blank', 'noopener,noreferrer'),
      },
    })
    reset()
  }

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-beige-deep/75 bg-beige/55 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <Badge variant="harvest" className="uppercase tracking-[0.18em] text-[11px]">
            Contact &amp; Location
          </Badge>
          <h2 className="mt-5 font-display text-4xl font-semibold leading-[1.08] text-forest-deep sm:text-5xl">
            Let&apos;s Grow <span className="text-harvest">Together.</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-forest-deep/80 sm:text-lg">
            Whether you are interested in healthy livestock, fresh agricultural produce, or farm
            machinery services, we would be happy to hear from you.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left column: Contact Info + Map */}
          <div className="w-full min-w-0 space-y-6 lg:col-span-5">
            <div className="overflow-hidden rounded-[2rem] border border-beige-deep bg-cream-pure p-5 shadow-sm sm:p-8">
              <h3 className="font-display text-2xl font-semibold text-forest-deep">
                Direct Contact Details
              </h3>

              <ul className="mt-6 space-y-5">
                <li className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-forest/10 text-forest">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold tracking-[0.14em] text-harvest uppercase">
                      Farm Location
                    </p>
                    <p className="mt-0.5 break-words text-sm font-medium text-forest-deep">
                      {FARM_CONFIG.locationLabel}
                    </p>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {FARM_CONFIG.locationNote}
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-forest/10 text-forest">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1 space-y-1.5">
                    <p className="text-xs font-semibold tracking-[0.14em] text-harvest uppercase">
                      Phone Numbers
                    </p>
                    <a
                      href={`tel:${FARM_CONFIG.phoneDisplay.replace(/\s+/g, '')}`}
                      className="block text-sm font-medium text-forest-deep hover:text-leaf-dark"
                    >
                      {FARM_CONFIG.phoneDisplay}{' '}
                      <span className="text-xs font-normal text-muted-foreground">
                        — {FARM_CONFIG.phoneLabel}
                      </span>
                    </a>
                    <a
                      href={`tel:${FARM_CONFIG.secondaryPhoneDisplay.replace(/\s+/g, '')}`}
                      className="block text-sm font-medium text-forest-deep hover:text-leaf-dark"
                    >
                      {FARM_CONFIG.secondaryPhoneDisplay}{' '}
                      <span className="text-xs font-normal text-muted-foreground">
                        — {FARM_CONFIG.secondaryPhoneLabel}
                      </span>
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-leaf/15 text-leaf-dark">
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold tracking-[0.14em] text-harvest uppercase">
                      WhatsApp
                    </p>
                    <a
                      href={buildWhatsAppUrl('Hello REDDY FARM! I would like to connect.')}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 inline-flex flex-wrap items-center gap-1.5 text-sm font-medium text-leaf-dark hover:underline"
                    >
                      {FARM_CONFIG.whatsappDisplay} — Chat on WhatsApp
                      <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-forest/10 text-forest">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold tracking-[0.14em] text-harvest uppercase">
                      Email
                    </p>
                    <a
                      href={`mailto:${FARM_CONFIG.email}`}
                      className="mt-0.5 block [overflow-wrap:anywhere] text-sm font-medium text-forest-deep hover:text-leaf-dark"
                    >
                      {FARM_CONFIG.email}
                    </a>
                  </div>
                </li>
              </ul>

              {(FARM_CONFIG.socials.instagram || FARM_CONFIG.socials.facebook) && (
                <div className="mt-7 flex flex-wrap gap-3 border-t border-beige-deep/65 pt-5">
                  {FARM_CONFIG.socials.instagram && (
                    <a
                      href={FARM_CONFIG.socials.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full border border-beige-deep bg-cream px-4 py-2 text-xs font-semibold text-forest-deep transition hover:bg-forest hover:text-cream"
                    >
                      Instagram
                    </a>
                  )}
                  {FARM_CONFIG.socials.facebook && (
                    <a
                      href={FARM_CONFIG.socials.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full border border-beige-deep bg-cream px-4 py-2 text-xs font-semibold text-forest-deep transition hover:bg-forest hover:text-cream"
                    >
                      Facebook
                    </a>
                  )}
                </div>
              )}
            </div>

            {/* Map card */}
            <div className="overflow-hidden rounded-[2rem] border border-beige-deep bg-forest text-cream shadow-sm">
              {FARM_CONFIG.googleMapsEmbedUrl ? (
                <div>
                  <iframe
                    title="REDDY FARM Google Map Location — Satala, Maharashtra 413523"
                    src={FARM_CONFIG.googleMapsEmbedUrl}
                    className="h-64 w-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-cream/15 px-5 py-3.5">
                    <div className="text-xs text-cream/85">
                      <span className="font-semibold text-cream">{FARM_CONFIG.locationLabel}</span>
                      {' · '}
                      <span>{FARM_CONFIG.locationNote}</span>
                    </div>
                    <Button asChild size="sm" variant="outlineLight" className="h-8 px-3.5 text-xs">
                      <a
                        href={FARM_CONFIG.googleMapsDirectionsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Directions
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="flex h-52 flex-col items-center justify-center gap-3 p-6 text-center forest-grain">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-cream/12 text-beige">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <p className="font-display text-xl font-semibold">Visit REDDY FARM</p>
                  <p className="max-w-xs text-xs text-cream/80">
                    Open directions in Google Maps to reach our farm and schedule a visit.
                  </p>
                  <Button asChild size="sm" variant="outlineLight">
                    <a
                      href={FARM_CONFIG.googleMapsDirectionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Open Google Maps
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </Button>
                </div>
              )}
            </div>
          </div>

          {/* Right column: Zod-validated Enquiry Form */}
          <div className="w-full min-w-0 lg:col-span-7">
            <div className="overflow-hidden rounded-[2rem] border border-beige-deep bg-cream-pure p-5 shadow-[var(--shadow-card)] sm:p-10">
              <h3 className="font-display text-3xl font-semibold text-forest-deep">
                Send a Business Enquiry
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Fill in your requirement below. Once validated, you can launch a pre-filled
                WhatsApp message directly to our team.
              </p>

              <form
                onSubmit={handleSubmit(onSubmit)}
                onChange={() => {
                  if (preparedUrl) setPreparedUrl(null)
                }}
                noValidate
                className="mt-7 space-y-5"
              >
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="fullName">Full Name</Label>
                    <Input
                      id="fullName"
                      placeholder="Your name"
                      aria-invalid={Boolean(errors.fullName)}
                      {...register('fullName')}
                    />
                    {errors.fullName && (
                      <p role="alert" className="text-xs font-semibold text-red-700">
                        {errors.fullName.message}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone / WhatsApp Number</Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="+91 98XXX XXXXX"
                      aria-invalid={Boolean(errors.phone)}
                      {...register('phone')}
                    />
                    {errors.phone && (
                      <p role="alert" className="text-xs font-semibold text-red-700">
                        {errors.phone.message}
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="category">What are you enquiring about?</Label>
                  <div className="relative">
                    <select
                      id="category"
                      style={{ appearance: 'none', WebkitAppearance: 'none', MozAppearance: 'none', backgroundImage: 'none' }}
                      className="flex h-11 w-full rounded-xl border border-input bg-cream-pure px-4 pr-10 py-2 text-sm text-forest-deep transition-colors focus-visible:outline-none focus-visible:border-leaf focus-visible:ring-2 focus-visible:ring-leaf/25"
                      {...register('category')}
                    >
                      <option value="Livestock (Goats)">Livestock (Goats)</option>
                      <option value="Sugarcane">Sugarcane</option>
                      <option value="Fresh Tomatoes">Fresh Tomatoes</option>
                      <option value="Seasonal Crops">Seasonal Crops</option>
                      <option value="Tractor & Machinery Services">
                        Tractor &amp; Machinery Services
                      </option>
                      <option value="General Enquiry">General Enquiry</option>
                    </select>
                    <ChevronDown
                      aria-hidden="true"
                      className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-forest/70"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    placeholder="Share quantities, preferred dates, or questions about livestock, produce, or machinery..."
                    aria-invalid={Boolean(errors.message)}
                    {...register('message')}
                  />
                  {errors.message && (
                    <p role="alert" className="text-xs font-semibold text-red-700">
                      {errors.message.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <Button type="submit" size="lg" disabled={isSubmitting}>
                    <Send className="h-4 w-4" aria-hidden="true" />
                    Prepare WhatsApp Enquiry
                  </Button>
                </div>

                {preparedUrl && (
                  <div
                    role="status"
                    className="mt-4 flex flex-col justify-between gap-4 rounded-2xl border border-leaf/35 bg-leaf/10 p-4 sm:flex-row sm:items-center"
                  >
                    <div className="flex items-start gap-2.5 text-sm text-forest-deep">
                      <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-leaf-dark" aria-hidden="true" />
                      <span>
                        <strong className="font-semibold">Your enquiry is ready.</strong> Click to
                        open WhatsApp with your pre-filled message.
                      </span>
                    </div>
                    <Button asChild size="sm" variant="leaf" className="shrink-0">
                      <a href={preparedUrl} target="_blank" rel="noopener noreferrer">
                        <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        Open WhatsApp Now
                      </a>
                    </Button>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
