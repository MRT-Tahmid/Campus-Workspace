import { Separator } from '@/components/ui/separator'

export default function Footer() {
  return (
    <footer className="mt-auto">
      <Separator />
      <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-5 text-sm text-muted-foreground sm:flex-row sm:justify-between">
        <p>Campus Workspace · For students with an institutional ac.bd email</p>
        <p>CSE-2340 Software Development I · IIUC</p>
      </div>
    </footer>
  )
}
