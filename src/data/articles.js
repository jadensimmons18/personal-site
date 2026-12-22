// Newest first. The first article gets the full treatment on the Articles page;
// the rest are listed underneath it.
export const articles = [
  {
    id: 'backprop-slowly',
    date: '2026',
    kind: 'Interactive essay',
    title: 'Backprop, Slowly: watching a neural network learn',
    summary:
      'One training step on real handwritten digits, paused long enough to follow each number from the pixels to the updated weights.',
    abstract:
      'Backpropagation is usually taught as a blur of matrix algebra. Here it runs at a walking pace on real handwritten digits. You can follow every multiplication, every error signal and every weight update as it happens, then change where the network starts and see how much that matters.',
    chapters: [
      'The data: seventy thousand handwritten digits',
      'The anatomy of a guess, and of a correction',
      'A network you can hold in your head',
      'The initialization lab',
    ],
    url: null, // add the address once nn-visualizer is deployed
    source: 'https://github.com/jadensimmons18/nn-visualizer',
  },
]
