import { useState } from 'react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { MotionConfig } from 'motion/react'
import { Toaster } from 'sonner'
import { AboutSection } from '@/components/AboutSection'
import { ContactSection } from '@/components/ContactSection'
import { DivisionsSection } from '@/components/DivisionsSection'
import { FloatingWhatsApp } from '@/components/FloatingWhatsApp'
import { Footer } from '@/components/Footer'
import { FoundersSection } from '@/components/FoundersSection'
import { GallerySection } from '@/components/GallerySection'
import { HeroSection } from '@/components/HeroSection'
import { Navbar } from '@/components/Navbar'
import { ProductsSection } from '@/components/ProductsSection'
import { ScrollProgress } from '@/components/ScrollProgress'
import { TechnologySection } from '@/components/TechnologySection'
import type { FarmDivision } from '@/data/farmData'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,
      refetchOnWindowFocus: false,
    },
  },
})

export default function App() {
  const [divisionFilter, setDivisionFilter] = useState<'all' | FarmDivision['category']>('all')

  return (
    <QueryClientProvider client={queryClient}>
      <MotionConfig reducedMotion="user">
        <div className="min-h-screen bg-cream text-forest-deep">
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-forest focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-cream focus:shadow-lg"
          >
            Skip to main content
          </a>
          <ScrollProgress />
          <Navbar />
          <main id="main-content">
            <HeroSection />
            <AboutSection />
            <FoundersSection />
            <DivisionsSection
              activeFilter={divisionFilter}
              onFilterChange={setDivisionFilter}
            />
            <TechnologySection />
            <GallerySection />
            <ProductsSection />
            <ContactSection />
          </main>
          <Footer onSelectDivision={setDivisionFilter} />
          <FloatingWhatsApp />
          <Toaster
            position="top-center"
            toastOptions={{
              style: {
                background: '#1B4332',
                color: '#FAF6EE',
                border: '1px solid #40916C',
              },
              classNames: {
                description: '!text-[#E6D5B8]',
                actionButton: '!bg-[#FAF6EE] !text-[#122D21] !font-semibold',
              },
            }}
          />
        </div>
      </MotionConfig>
    </QueryClientProvider>
  )
}
