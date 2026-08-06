import Link from 'next/link'
import type { ComponentProps, ReactNode } from 'react'

/*
  Dvije vrste gumba i ništa više.

  `signal` je jedina upaljena crvena ploha na stranici uz kazaljku — primarna
  radnja se ponaša kao lampica koja ostane gorjeti nakon provjere žarulja.
  `ghost` je utisnut u ploču i nosi sve ostalo.
*/

const base =
  'inline-flex items-center justify-center gap-2.5 h-12 px-6 text-[0.9375rem] font-semibold tracking-[0.01em] ' +
  'transition-[background-color,color,box-shadow,border-color] duration-200 ease-out select-none'

const variants = {
  signal:
    'text-white bg-[#c10f1b] border border-[#e0202d] shadow-[0_0_24px_-10px_#ff2f3d] ' +
    'hover:bg-[#d4121f] hover:shadow-[0_0_34px_-8px_#ff2f3d] active:bg-[#a80d17]',
  ghost:
    'text-read border border-edge bg-[#14171a] hover:border-edge-2 hover:text-white hover:bg-[#1a1e22]',
} as const

type Variant = keyof typeof variants

export function ButtonLink({
  href,
  variant = 'ghost',
  className = '',
  children,
  ...rest
}: { href: string; variant?: Variant; className?: string; children: ReactNode } & Omit<
  ComponentProps<typeof Link>,
  'href' | 'className'
>) {
  const cls = `${base} ${variants[variant]} ${className}`
  if (href.startsWith('#') || href.startsWith('tel:') || href.startsWith('mailto:') || href.startsWith('http')) {
    return (
      <a href={href} className={cls}>
        {children}
      </a>
    )
  }
  return (
    <Link href={href} className={cls} {...rest}>
      {children}
    </Link>
  )
}

export function Button({
  variant = 'ghost',
  className = '',
  children,
  ...rest
}: { variant?: Variant } & ComponentProps<'button'>) {
  return (
    <button className={`${base} ${variants[variant]} ${className} disabled:opacity-55`} {...rest}>
      {children}
    </button>
  )
}
