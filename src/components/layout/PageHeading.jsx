export default function PageHeading({ title, description, action }) {
  return (
    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="min-w-0">
        <h1 className="text-3xl font-semibold break-words">{title}</h1>
        {description && <p className="mt-1 break-words text-muted-foreground">{description}</p>}
      </div>
      {action}
    </div>
  )
}
