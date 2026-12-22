/** Splits off the first letter of a paragraph so it can be set large. */
export function DropCap({ text, className }) {
  return (
    <p className={className}>
      <span aria-hidden="true"><span className="dropcap">{text[0]}</span>{text.slice(1)}</span>
      <span className="sr-only">{text}</span>
    </p>
  )
}
