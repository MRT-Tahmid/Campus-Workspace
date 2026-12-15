import { AlertDialog as AlertDialogPrimitive } from 'radix-ui'
import { cn } from '@/lib/utils'

// A confirmation dialog: unlike Dialog, it cannot be closed by clicking outside
const AlertDialog = AlertDialogPrimitive.Root
const AlertDialogCancel = AlertDialogPrimitive.Cancel

function AlertDialogContent({ className, ...props }) {
  return (
    <AlertDialogPrimitive.Portal>
      <AlertDialogPrimitive.Overlay className="fixed inset-0 z-50 bg-primary/45 data-[state=open]:animate-in data-[state=open]:fade-in-0" />
      <AlertDialogPrimitive.Content
        data-slot="alert-dialog-content"
        className={cn('fixed top-1/2 left-1/2 z-50 grid w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 gap-4 rounded-xl border bg-card p-6 shadow-lg', className)}
        {...props}
      />
    </AlertDialogPrimitive.Portal>
  )
}
function AlertDialogTitle({ className, ...props }) {
  return <AlertDialogPrimitive.Title className={cn('font-serif text-xl font-semibold', className)} {...props} />
}
function AlertDialogDescription({ className, ...props }) {
  return <AlertDialogPrimitive.Description className={cn('text-sm break-words text-muted-foreground', className)} {...props} />
}

export { AlertDialog, AlertDialogCancel, AlertDialogContent, AlertDialogTitle, AlertDialogDescription }
