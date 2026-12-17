import { cn } from '../../lib/utils'

function Badge({ className, ...props }) {
  return <span className={cn('inline-flex items-center rounded-full border border-theme bg-panel-muted px-3 py-1 text-xs font-medium text-ink', className)} {...props} />
}

export { Badge }
