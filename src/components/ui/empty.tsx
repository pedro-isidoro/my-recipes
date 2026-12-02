import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

/** Empty do shadcn/ui: estado vazio alinhado à esquerda, com borda tracejada. */
function Empty({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      data-slot="empty"
      className={cn('flex flex-col items-start gap-3 rounded-2xl border border-dashed border-line-strong bg-surface px-6 py-10', className)}
      {...props}
    />
  )
}

function EmptyTitle({ className, ...props }: ComponentProps<'p'>) {
  return <p data-slot="empty-title" className={cn('font-display text-xl font-semibold', className)} {...props} />
}

function EmptyDescription({ className, ...props }: ComponentProps<'p'>) {
  return <p data-slot="empty-description" className={cn('text-ink-muted', className)} {...props} />
}

function EmptyContent({ className, ...props }: ComponentProps<'div'>) {
  return <div data-slot="empty-content" className={cn('flex flex-wrap gap-2 pt-1', className)} {...props} />
}

export { Empty, EmptyContent, EmptyDescription, EmptyTitle }
