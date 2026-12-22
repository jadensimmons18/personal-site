import { DIGIT, forwardPass } from '../lib/network.js'

// Geometry copied from the drawing in Introduction to neural networks.
const CELL = 36
const GRID = { x: 36, y: 160 }
const HIDDEN = { x: 590, r: 25, gap: 76 }
const OUTPUT = { x: 820, r: 18, gap: 48 }
const MIDDLE = 300

const pixel = (i) => ({
  x: GRID.x + (i % 7) * CELL + CELL / 2,
  y: GRID.y + Math.floor(i / 7) * CELL + CELL / 2,
})
const hiddenY = (j) => MIDDLE + (j - 2.5) * HIDDEN.gap
const outputY = (k) => MIDDLE + (k - 4.5) * OUTPUT.gap

const ink = (v) => {
  const c = Math.round(244 - v * 218)
  return `rgb(${c}, ${c - 1}, ${c - 6})`
}
// Neutral grey towards clay as the value rises.
const warm = (v) => {
  const a = Math.pow(Math.min(1, v), 0.75)
  const mix = (from, to) => Math.round(from + (to - from) * a)
  return `rgb(${mix(236, 196)}, ${mix(234, 82)}, ${mix(226, 46)})`
}

// Every use of the figure shows the same pass, so compute it once.
const pass = forwardPass()
const strongest = (rows) => Math.max(...rows.flat().map(Math.abs))
const maxHidden = Math.max(1, ...pass.hidden)

function Wire({ from, to, value, max }) {
  const a = Math.abs(value) / max
  return (
    <line
      x1={from.x} y1={from.y} x2={to.x} y2={to.y}
      className={value >= 0 ? 'edge p' : 'edge n'}
      strokeOpacity={(0.1 + 0.7 * Math.pow(a, 0.8)).toFixed(2)}
      strokeWidth={(0.6 + 3.6 * a).toFixed(1)}
    />
  )
}

/** The network drawing. `compact` drops the small labels for use as a thumbnail. */
export function NetworkFigure({ compact = false }) {
  const max1 = strongest(pass.toHidden)
  const max2 = strongest(pass.toOutput)
  return (
    <svg
      viewBox={compact ? '10 60 950 480' : '0 0 1000 560'}
      className="net-svg"
      role="img"
      aria-label="A handwritten 3 feeding six hidden neurons and ten outputs"
    >
      {!compact &&
        [
          [162, 'Input', '7 × 7 = 49 pixels'],
          [HIDDEN.x, 'Hidden layer', '6 neurons'],
          [860, 'Output', '10 digits'],
        ].map(([x, title, sub]) => (
          <g key={title} textAnchor="middle">
            <text x={x} y={34} className="col-title">{title}</text>
            <text x={x} y={54} className="col-sub">{sub}</text>
          </g>
        ))}

      {pass.toHidden.map((row, j) =>
        row.map((value, i) => (
          <Wire key={`${j}-${i}`} from={pixel(i)} to={{ x: HIDDEN.x - 23, y: hiddenY(j) }} value={value} max={max1} />
        )),
      )}
      {pass.toOutput.map((row, k) =>
        row.map((value, j) => (
          <Wire
            key={`${k}-${j}`}
            from={{ x: HIDDEN.x + 23, y: hiddenY(j) }}
            to={{ x: OUTPUT.x - 16, y: outputY(k) }}
            value={value}
            max={max2}
          />
        )),
      )}

      <rect x={GRID.x - 6} y={GRID.y - 6} width={7 * CELL + 12} height={7 * CELL + 12} rx={10} className="grid-frame" />
      {DIGIT.map((v, i) => (
        <rect key={i} x={pixel(i).x - 15} y={pixel(i).y - 15} width={30} height={30} rx={5} className="pixel" fill={ink(v)} />
      ))}

      {pass.hidden.map((v, j) => (
        <g key={j}>
          <circle cx={HIDDEN.x} cy={hiddenY(j)} r={HIDDEN.r} className="body" style={{ fill: warm(v / maxHidden) }} />
          {!compact && (
            <text x={HIDDEN.x} y={hiddenY(j) + 4} textAnchor="middle" className={v / maxHidden > 0.55 ? 'val light' : 'val'}>
              {v.toFixed(2)}
            </text>
          )}
        </g>
      ))}

      {pass.output.map((p, k) => (
        <g key={k}>
          <rect x={OUTPUT.x + 28} y={outputY(k) - 6} width={86} height={12} rx={3} className="bar-track" />
          <rect x={OUTPUT.x + 28} y={outputY(k) - 6} width={86 * p} height={12} rx={3} className="bar" />
          <circle cx={OUTPUT.x} cy={outputY(k)} r={OUTPUT.r} className="body" style={{ fill: warm(p) }} />
          <text x={OUTPUT.x} y={outputY(k) + 5} textAnchor="middle" className="digit">{k}</text>
          {!compact && <text x={OUTPUT.x + 122} y={outputY(k) + 4} className="val">{(p * 100).toFixed(1)}%</text>}
        </g>
      ))}
    </svg>
  )
}
