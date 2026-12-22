// Lowercase words with accents removed. A hyphenated word also counts as one
// word, so "fullstack" finds "full-stack".
function words(text) {
  const plain = text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  return `${plain} ${plain.replaceAll('-', '')}`.split(/[^a-z0-9+#]+/).filter(Boolean)
}

/**
 * Projects whose title, tools, category or topics contain every word typed.
 * A typed word matches the start of a word, so results appear while typing.
 * Projects that use a tool with exactly that name come first ("C", "React").
 */
export function searchProjects(projects, query) {
  const typed = query.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').split(/[^a-z0-9+#-]+/).filter(Boolean)
  const usesTool = ({ tools }) => tools.some((tool) => tool.toLowerCase() === query.trim().toLowerCase())
  return projects
    .filter(({ title, tools, category, topics }) => {
      const found = words([title, category, ...tools, ...topics].join(' '))
      return typed.every((t) => t.split('-').filter(Boolean).every((part) => found.some((word) => word.startsWith(part))))
    })
    .sort((a, b) => usesTool(b) - usesTool(a))
}
