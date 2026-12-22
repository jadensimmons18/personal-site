import { ExternalLink } from './ExternalLink.jsx'

const MARKS = { bold: 'strong', italic: 'em', strike: 's', underline: 'u', code: 'code' }
const BLOCKS = { paragraph: 'p', bulletList: 'ul', orderedList: 'ol', listItem: 'li', blockquote: 'blockquote' }

function Text({ text, marks = [] }) {
  return marks.reduce((inside, { type, attrs }) => {
    if (type === 'link') {
      return /^(https?:|mailto:|\/)/i.test(attrs.href) ? <ExternalLink href={attrs.href}>{inside}</ExternalLink> : inside
    }
    const Tag = MARKS[type]
    return Tag ? <Tag>{inside}</Tag> : inside
  }, text)
}

function Node({ node }) {
  const { type, attrs, content = [] } = node
  const inside = content.map((child, i) => <Node key={i} node={child} />)
  if (type === 'text') return <Text {...node} />
  if (type === 'hardBreak') return <br />
  if (type === 'horizontalRule') return <hr />
  if (type === 'image') return <img src={attrs.src} alt={attrs.alt ?? ''} loading="lazy" />
  if (type === 'codeBlock') return <pre><code>{inside}</code></pre>
  if (type === 'heading') return attrs.level === 2 ? <h2>{inside}</h2> : <h3>{inside}</h3>
  const Tag = BLOCKS[type]
  return Tag ? <Tag>{inside}</Tag> : inside
}

/** Shows a post written in the blog editor. Visitors don't have to download the editor. */
export function RichText({ body }) {
  return <div className="rich">{(body.content ?? []).map((node, i) => <Node key={i} node={node} />)}</div>
}
