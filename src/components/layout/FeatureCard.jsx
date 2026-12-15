import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export default function FeatureCard({ icon: Icon, title, text }) {
  return (
    <Card>
      <CardHeader>
        <span className="mb-1 grid size-10 place-items-center rounded-lg bg-secondary text-primary">
          <Icon className="size-5" aria-hidden="true" />
        </span>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent className="text-muted-foreground">{text}</CardContent>
    </Card>
  )
}
