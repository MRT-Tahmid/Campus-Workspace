import { Code, GraduationCap, Mail } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

const DEVELOPER = {
  name: 'Mohammad Muhaiminur Rahman',
  nickname: 'Tahmid',
  email: 'muhaiminur.rahman2005@gmail.com',
  github: 'https://github.com/MRT-Tahmid',
}

// About the project, about the developer, and how to contact him
export default function AboutSection() {
  return (
    <div className="space-y-12">
      <section aria-labelledby="about-heading">
        <h2 id="about-heading" className="mb-4 text-2xl font-semibold">About</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>This project</CardTitle>
              <CardDescription>CSE-2340 Software Development I</CardDescription>
            </CardHeader>
            <CardContent>
              Campus Workspace is a personal mini project for the Software Development I course. It is a React
              application with Firebase Authentication and Cloud Firestore, where students with a verified
              institutional email keep private notes.
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <GraduationCap className="size-5" aria-hidden="true" />
                The developer
              </CardTitle>
              <CardDescription>BSc in CSE, IIUC</CardDescription>
            </CardHeader>
            <CardContent>
              I am {DEVELOPER.name} ({DEVELOPER.nickname}), currently studying for a BSc in Computer Science and
              Engineering at International Islamic University Chittagong (IIUC).
            </CardContent>
          </Card>
        </div>
      </section>

      <section aria-labelledby="contact-heading">
        <h2 id="contact-heading" className="mb-4 text-2xl font-semibold">Contact me</h2>
        <Card>
          <CardContent className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-muted-foreground">Questions or suggestions about this project are welcome.</p>
            <div className="flex flex-col gap-2 sm:flex-row">
              <Button asChild>
                <a href={`mailto:${DEVELOPER.email}`}>
                  <Mail /> Email me
                </a>
              </Button>
              <Button asChild variant="outline">
                <a href={DEVELOPER.github} target="_blank" rel="noreferrer">
                  <Code /> GitHub: MRT-Tahmid
                </a>
              </Button>
            </div>
          </CardContent>
          <CardContent className="text-sm break-all text-muted-foreground">{DEVELOPER.email}</CardContent>
        </Card>
      </section>
    </div>
  )
}
