import type { InputHTMLAttributes, SelectHTMLAttributes, TextareaHTMLAttributes } from 'react'
import { cn } from '../../lib/format'

const fieldClass =
  'min-h-11 w-full min-w-0 rounded-sm border border-black/10 bg-white px-3 py-2.5 text-base text-ink outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/20 md:min-h-12 md:px-3.5 md:py-3 md:text-sm'

export function Label({ children, htmlFor }: { children: string; htmlFor?: string }) {
  return (
    <label htmlFor={htmlFor} className="mb-1.5 block text-xs font-semibold tracking-[0.14em] text-muted uppercase">
      {children}
    </label>
  )
}

export function Input({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return <input className={cn(fieldClass, className)} {...props} />
}

export function Select({ className, children, ...props }: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select className={cn(fieldClass, className)} {...props}>
      {children}
    </select>
  )
}

export function Textarea({ className, ...props }: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea className={cn(fieldClass, 'min-h-32 resize-y', className)} {...props} />
}
