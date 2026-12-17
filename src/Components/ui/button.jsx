import { cva } from 'class-variance-authority'
import { cn } from '../../lib/utils'

const buttonVariants = cva('inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400 disabled:pointer-events-none disabled:opacity-50', {
  variants: {
    variant: {
      primary: 'bg-accent text-accent-foreground hover:brightness-95',
      secondary: 'border border-theme bg-transparent text-ink hover:bg-panel-muted',
      dark: 'border border-white/30 bg-black/10 text-white hover:border-white hover:bg-white/10',
      link: 'text-ink underline-offset-4 hover:underline',
    },
    size: { default: 'h-11 px-5', sm: 'h-9 px-4 text-xs', lg: 'h-13 px-6 text-base', icon: 'size-10' },
  },
  defaultVariants: { variant: 'primary', size: 'default' },
})

function Button({ className, variant, size, href, ...props }) {
  const Component = href ? 'a' : 'button'
  return <Component href={href} className={cn(buttonVariants({ variant, size }), className)} {...props} />
}

export { Button }
