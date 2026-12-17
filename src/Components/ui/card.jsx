import { cn } from '../../lib/utils'

function Card({ className, ...props }) { return <div className={cn('rounded-3xl border border-theme bg-panel text-ink shadow-sm', className)} {...props} /> }
function CardHeader({ className, ...props }) { return <div className={cn('flex flex-col gap-2 p-6', className)} {...props} /> }
function CardTitle({ className, ...props }) { return <h3 className={cn('font-semibold tracking-tight', className)} {...props} /> }
function CardDescription({ className, ...props }) { return <p className={cn('text-sm text-muted', className)} {...props} /> }
function CardContent({ className, ...props }) { return <div className={cn('px-6 pb-6', className)} {...props} /> }

export { Card, CardHeader, CardTitle, CardDescription, CardContent }
