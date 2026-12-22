// Every read and write of the site's content. The database itself decides who
// may write (see supabase/setup.sql); nothing here has to be trusted.
import { slugify } from './format.js'
import { pictures } from './postBody.js'
import { shrinkImage } from './shrinkImage.js'
import { supabase } from './supabase.js'

const POST_LIST = 'id, slug, date, title, summary, published'

async function run(query) {
  const { data, error } = await query
  if (error) throw error
  return data
}

export async function fetchContent() {
  const [projects, articles, posts] = await Promise.all([
    run(supabase.from('projects').select().order('created_at', { ascending: false })),
    run(supabase.from('articles').select().order('date', { ascending: false }).order('created_at', { ascending: false })),
    run(supabase.from('posts').select(POST_LIST).order('date', { ascending: false }).order('created_at', { ascending: false })),
  ])
  return { projects, articles, posts }
}

/** One full post, or null if there is none at that address. */
export function fetchPost(slug) {
  return run(supabase.from('posts').select().eq('slug', slug).maybeSingle())
}

/** Adds a row, or changes it if it has an id. Fails if the database changed nothing. */
export function save(table, { id, ...values }) {
  const query = id ? supabase.from(table).update(values).eq('id', id) : supabase.from(table).insert(values)
  return run(query.select().single())
}

export function remove(table, id) {
  return run(supabase.from(table).delete().eq('id', id).select().single())
}

/** Saves a post. A new post gets its address from its title, and keeps it from then on. */
export async function savePost(post) {
  if (post.id) return save('posts', post)
  const slug = slugify(post.title)
  try {
    return await save('posts', { ...post, slug })
  } catch (error) {
    if (error.code !== '23505') throw error // 23505: that address is taken
    return save('posts', { ...post, slug: `${slug}-${Date.now().toString(36)}` })
  }
}

/** Deletes a post, then the pictures uploaded for it. */
export async function removePost(id) {
  const { body } = await remove('posts', id)
  await Promise.all(pictures(body).map((src) => removeImage(src).catch(console.error)))
}

/** Uploads a picture and returns its address. */
export async function uploadImage(file) {
  const picture = await shrinkImage(file)
  const path = `${crypto.randomUUID()}.jpg`
  const images = supabase.storage.from('images')
  await run(images.upload(path, picture, { contentType: 'image/jpeg', cacheControl: '31536000' }))
  return images.getPublicUrl(path).data.publicUrl
}

/** Deletes an uploaded picture. Pictures that ship with the site are left alone. */
export async function removeImage(address) {
  const [, path] = address?.split('/storage/v1/object/public/images/') ?? []
  if (path) await run(supabase.storage.from('images').remove([path]))
}
