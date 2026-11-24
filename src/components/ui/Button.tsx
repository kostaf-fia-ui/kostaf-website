import type { ComponentProps } from 'react'

export function Button({
  className = '',
  type = 'button',
  ...props
}: ComponentProps<'button'>) {
  return (
    <button
      type={type}
      className={`rounded border border-slate-400 px-4 py-2 text-sm font-medium hover:bg-slate-100 ${className}`}
      {...props}
    />
  )
}
