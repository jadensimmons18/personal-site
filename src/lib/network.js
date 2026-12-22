// Computes one forward pass of a small 49 → 6 → 10 network, for NetworkFigure.
// It is the network from Introduction to neural networks, with random (untrained) weights.

// A handwritten 3 from MNIST, shrunk to 7×7. 0 is blank paper, 1 is full ink.
export const DIGIT = [
  0, 0, 0, 0, 0, 0, 0,
  0, 0.1, 0.84, 0.79, 0.49, 0, 0,
  0, 0, 0.01, 0.62, 0.51, 0, 0,
  0, 0.07, 1, 0.75, 0.05, 0, 0,
  0, 0, 0, 0.21, 0.8, 0.08, 0,
  0, 0, 0.36, 0.33, 0.81, 0.13, 0,
  0, 0, 0.13, 0.32, 0.07, 0.01, 0,
]

// Small seeded random generator, so the drawing is the same on every visit.
function createRandom(seed) {
  let s = seed
  return () => {
    s = (s + 0x6d2b79f5) | 0
    let t = Math.imul(s ^ (s >>> 15), 1 | s)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

// He initialization: normal weights with variance 2 / (number of inputs).
function heWeights(outputs, inputs, random) {
  const sigma = Math.sqrt(2 / inputs)
  const normal = () => Math.sqrt(-2 * Math.log(1 - random())) * Math.cos(2 * Math.PI * random())
  return Array.from({ length: outputs }, () => Array.from({ length: inputs }, () => sigma * normal()))
}

const sum = (values) => values.reduce((a, b) => a + b, 0)

// The signal on each wire: its weight times the value entering it.
const signals = (weights, inputs) => weights.map((row) => row.map((w, i) => w * inputs[i]))

export function forwardPass(seed = 1) {
  const random = createRandom(seed)
  const toHidden = signals(heWeights(6, 49, random), DIGIT)
  const hidden = toHidden.map((row) => Math.max(0, sum(row))) // ReLU
  const toOutput = signals(heWeights(10, 6, random), hidden)
  const exps = toOutput.map((row) => Math.exp(sum(row)))
  const total = sum(exps)
  return { toHidden, hidden, toOutput, output: exps.map((e) => e / total) } // softmax
}
