import { Label } from '@/components/ui/label'

// Label + control + hint or error message, connected for screen readers
export default function FormField({ id, label, error, hint, children }) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id}>{label}</Label>
      {children}
      {(error || hint) && (
        <p id={`${id}-message`} className={error ? 'text-sm text-destructive' : 'text-sm text-muted-foreground'}>
          {error || hint}
        </p>
      )}
    </div>
  )
}
