const formatter = new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium', timeStyle: 'short' })

export function formatDate(date) {
  return date ? formatter.format(date) : 'Just now'
}
