/** '2026-12-22' becomes 'Dec 22, 2026'. */
export function formatDate(date) {
  const [year, month, day] = date.split('-').map(Number)
  return new Date(year, month - 1, day).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

/** Today's date where you are, as '2026-12-22'. */
export function today() {
  const now = new Date()
  return [now.getFullYear(), now.getMonth() + 1, now.getDate()].map((n) => String(n).padStart(2, '0')).join('-')
}

/** 'React, Vite' becomes ['React', 'Vite']. */
export function splitList(text) {
  return text.split(',').map((item) => item.trim()).filter(Boolean)
}

/** Adds https:// when it is missing. Empty text becomes null. Throws if it is not an address. */
export function cleanUrl(text) {
  const value = text.trim()
  if (!value) return null
  if (/^\/(?!\/)/.test(value)) return value // a page on this site
  const full = /^https?:\/\//i.test(value) ? value : `https://${value}`
  if (!URL.canParse(full) || !new URL(full).hostname.includes('.')) throw new Error(`“${value}” is not a web address.`)
  return new URL(full).href
}

/** 'My First Post!' becomes 'my-first-post'. */
export function slugify(title) {
  const slug = title.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').slice(0, 60).replace(/^-|-$/g, '')
  return !slug || slug === 'new' ? 'post' : slug
}
