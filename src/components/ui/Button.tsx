import { Link } from 'react-router-dom'
import { cn } from '../../lib/format'
import type { ButtonHTMLAttributes, ReactNode } from 'react'

type Variant = 'primary' | 'secondary' | 'ghost' | 'dark' | 'whatsapp' | 'gold-ghost'
type Size = 'md' | 'lg'

const variants: Record<Variant, string> = {
  primary: 'bg-gold text-ink hover:bg-gold-deep',
  secondary: 'bg-white text-ink border border-black/10 hover:border-gold',
  ghost: 'bg-transparent text-ink border border-black/15 hover:border-ink',
  dark: 'bg-ink text-ivory hover:bg-charcoal',
  whatsapp: 'bg-[#128C7E] text-white hover:bg-[#0d6d62]',
  'gold-ghost': 'bg-transparent text-white border border-white/35 hover:border-gold hover:text-gold',
}

const sizes: Record<Size, string> = {
  md: 'h-11 px-5 text-sm',
  lg: 'h-12 px-6 text-[15px]',
}

interface CommonProps {
  children: ReactNode
  variant?: Variant
  size?: Size
  className?: string
}

interface ButtonProps extends CommonProps, Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  to?: never
  href?: never
}

interface LinkButtonProps extends CommonProps {
  to: string
}

interface AnchorButtonProps extends CommonProps {
  href: string
  target?: string
  rel?: string
}

const base =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-sm font-semibold tracking-wide transition duration-300 disabled:cursor-not-allowed disabled:opacity-60'

export function Button({ children, variant = 'primary', size = 'md', className, ...props }: ButtonProps) {
  return (
    <button className={cn(base, variants[variant], sizes[size], className)} {...props}>
      {children}
    </button>
  )
}

export function ButtonLink({ children, to, variant = 'primary', size = 'md', className }: LinkButtonProps) {
  return (
    <Link to={to} className={cn(base, variants[variant], sizes[size], className)}>
      {children}
    </Link>
  )
}

export function ButtonAnchor({
  children,
  href,
  variant = 'primary',
  size = 'md',
  className,
  target,
  rel,
}: AnchorButtonProps) {
  return (
    <a href={href} target={target} rel={rel} className={cn(base, variants[variant], sizes[size], className)}>
      {children}
    </a>
  )
}
