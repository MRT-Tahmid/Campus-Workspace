import { Card, CardContent, CardDescription, CardHeader } from '@/components/ui/card'

export default function AuthCard({ title, description, children }) {
  return (
    <Card className="mx-auto my-4 w-full max-w-md">
      <CardHeader>
        <h1 className="text-2xl font-semibold">{title}</h1>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">{children}</CardContent>
    </Card>
  )
}
