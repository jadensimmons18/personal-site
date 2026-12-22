// Asks the database for one project title. Vercel runs this every few hours (see
// "schedules" in vercel.json), so a quiet week doesn't pause the free Supabase
// project. It reads only what any visitor can, so it needs no protection.
export async function GET() {
  const url = process.env.VITE_SUPABASE_URL
  const key = process.env.VITE_SUPABASE_PUBLISHABLE_KEY
  if (!url || !key) return reply(500, 'The Supabase settings are missing.')
  try {
    const response = await fetch(new URL('/rest/v1/projects?select=title&limit=1', url), {
      headers: { apikey: key },
      signal: AbortSignal.timeout(8000),
    })
    return response.ok ? reply(200, 'The database is awake.') : reply(502, `The database answered ${response.status}.`)
  } catch {
    return reply(502, 'The database could not be reached.')
  }
}

function reply(status, message) {
  return Response.json({ message }, { status, headers: { 'Cache-Control': 'no-store' } })
}
