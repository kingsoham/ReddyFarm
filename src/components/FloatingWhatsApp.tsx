import { MessageCircle } from 'lucide-react'
import { buildWhatsAppUrl } from '@/data/farmData'

export function FloatingWhatsApp() {
  return (
    <a
      href={buildWhatsAppUrl('Hello REDDY FARM! I have a quick enquiry.')}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with REDDY FARM on WhatsApp"
      className="fixed bottom-4 right-4 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full border border-beige/45 bg-forest text-beige shadow-[var(--shadow-elevated)] transition-all duration-200 hover:scale-105 hover:bg-leaf-dark hover:text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-beige sm:bottom-6 sm:right-6 sm:h-12 sm:w-12"
    >
      <MessageCircle className="h-5 w-5" aria-hidden="true" />
    </a>
  )
}
