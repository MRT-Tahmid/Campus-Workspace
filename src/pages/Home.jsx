import { Link } from 'react-router-dom'
import { ArrowRight, MailCheck, MonitorSmartphone, NotebookPen, ShieldCheck } from 'lucide-react'
import { useAuth } from '@/hooks/useAuth'
import { Button } from '@/components/ui/button'
import FeatureCard from '@/components/layout/FeatureCard'
import AboutSection from '@/components/layout/AboutSection'

const FEATURES = [
  { icon: MailCheck, title: 'Institutional access', text: 'Accounts are limited to verified ac.bd email addresses.' },
  { icon: NotebookPen, title: 'Personal notes', text: 'Write, edit and organise lecture notes, tasks and reminders.' },
  { icon: MonitorSmartphone, title: 'On every device', text: 'Notes are stored in Cloud Firestore and follow your account.' },
  { icon: ShieldCheck, title: 'Private by rule', text: 'Database security rules let only you read or change your notes.' },
]

export default function Home() {
  const { status } = useAuth()

  return (
    <div className="space-y-12">
      <section className="rounded-2xl bg-primary px-6 py-12 text-primary-foreground sm:px-12 sm:py-16">
        <p className="mb-3 font-semibold text-[#b9d5f6]">For university students</p>
        <h1 className="max-w-2xl text-4xl font-semibold sm:text-5xl">Campus Workspace</h1>
        <p className="mt-4 max-w-xl text-lg text-white/85">
          A private place for your study notes. Sign in with your institutional email and pick up where you left
          off, on any device.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          {status === 'authenticated' ? (
            <Button asChild size="lg" variant="secondary">
              <Link to="/dashboard">
                Open your dashboard <ArrowRight />
              </Link>
            </Button>
          ) : (
            <>
              <Button asChild size="lg" variant="secondary">
                <Link to="/register">Create Account</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-white/50 bg-transparent hover:bg-white/10 hover:text-white">
                <Link to="/login">Sign In</Link>
              </Button>
            </>
          )}
        </div>
      </section>

      <section aria-labelledby="features-heading">
        <h2 id="features-heading" className="mb-4 text-2xl font-semibold">What you get</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feature) => (
            <FeatureCard key={feature.title} {...feature} />
          ))}
        </div>
      </section>

      <AboutSection />
    </div>
  )
}
