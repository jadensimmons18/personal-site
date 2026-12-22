function walk(node, visit) {
  visit(node)
  node.content?.forEach((child) => walk(child, visit))
}

/** The opening words of a post, used when it has no summary of its own. */
export function excerpt(body, length = 160) {
  const words = []
  body.content?.forEach((block) => {
    if (block.type !== 'paragraph') return
    let text = ''
    walk(block, (node) => { text += node.type === 'hardBreak' ? ' ' : node.text ?? '' })
    if (text.trim()) words.push(text.trim())
  })
  const text = words.join(' ')
  return text.length <= length ? text : `${text.slice(0, length).replace(/\s+\S*$/, '')}…`
}

/** The addresses of every picture in a post. */
export function pictures(body) {
  const found = []
  walk(body, (node) => { if (node.type === 'image') found.push(node.attrs.src) })
  return found
}
