import { CircleAlert, CircleCheck, Info } from 'lucide-react'
import { Alert, AlertDescription } from '@/components/ui/alert'

const ICONS = { default: Info, destructive: CircleAlert, success: CircleCheck }

// One small component for every success, error and info message
export default function Feedback({ variant = 'default', children }) {
  const Icon = ICONS[variant]
  return (
    <Alert variant={variant}>
      <Icon aria-hidden="true" />
      <AlertDescription>{children}</AlertDescription>
    </Alert>
  )
}
