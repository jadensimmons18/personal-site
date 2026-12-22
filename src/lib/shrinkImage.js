const MAX_WIDTH = 1600

/**
 * Redraws a picture as a JPEG at most 1600px wide. Pages load faster, and the
 * hidden details phones add to photos, such as where they were taken, are lost.
 */
export async function shrinkImage(file) {
  let bitmap
  try {
    bitmap = await createImageBitmap(file)
  } catch {
    throw new Error('That file could not be read as a picture. Try a JPG, PNG or WebP.')
  }
  const scale = Math.min(1, MAX_WIDTH / bitmap.width)
  const canvas = document.createElement('canvas')
  canvas.width = Math.round(bitmap.width * scale)
  canvas.height = Math.round(bitmap.height * scale)
  const context = canvas.getContext('2d')
  context.fillStyle = '#fffefb' // behind transparent areas
  context.fillRect(0, 0, canvas.width, canvas.height)
  context.drawImage(bitmap, 0, 0, canvas.width, canvas.height)
  bitmap.close()
  const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.88))
  if (!blob) throw new Error('That picture could not be prepared for upload.')
  return blob
}
