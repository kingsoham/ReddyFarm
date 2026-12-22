import { cn } from '@/lib/utils'

interface BrandLogoProps {
  tone?: 'light' | 'dark'
  showSubtitle?: boolean
  className?: string
}

/**
 * Official REDDY FARM brand lockup featuring the custom farmer & wheat emblem.
 * Uses transparent PNG marks tinted to Earth Beige (dark bg) and Forest Green (light bg).
 */
export function BrandLogo({ tone = 'dark', showSubtitle = true, className }: BrandLogoProps) {
  const isLight = tone === 'light'

  return (
    <span className={cn('inline-flex items-center gap-3 select-none', className)}>
      <img
        src={isLight ? '/images/logo-mark-light.png' : '/images/logo-mark-dark.png'}
        alt="REDDY FARM emblem"
        width={48}
        height={48}
        className="h-11 w-11 shrink-0 object-contain sm:h-12 sm:w-12"
      />

      <span className="flex flex-col leading-none">
        <span className="font-display text-lg font-bold tracking-[0.06em] uppercase sm:text-[20px]">
          <span className={isLight ? 'text-cream' : 'text-forest-deep'}>Reddy</span>{' '}
          <span className={isLight ? 'text-beige' : 'text-harvest'}>Farm</span>
        </span>
        {showSubtitle && (
          <span
            className={cn(
              'mt-1 text-[9.5px] font-medium tracking-[0.2em] uppercase',
              isLight ? 'text-beige/82' : 'text-harvest',
            )}
          >
            Growing Trust, Naturally
          </span>
        )}
      </span>
    </span>
  )
}
