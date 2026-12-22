// The starting article. The live site reads articles from the database; this copy
// is shown before the database is set up, or if it cannot be reached.
export const articles = [
  {
    id: 'introduction-to-neural-networks',
    date: '2026-12-22',
    title: 'Introduction to neural networks',
    summary:
      'One training step on real handwritten digits, paused long enough to follow each number from the pixels to the updated weights.',
    url: '/articles/introduction-to-neural-networks/',
  },
]

// Extra detail for articles built into this site, found by their address. The
// Articles page shows it while that article is the newest one.
export const articleDetails = {
  '/articles/introduction-to-neural-networks/': {
    kind: 'Interactive essay',
    abstract:
      'Backpropagation is usually taught as a blur of matrix algebra. Here it runs at a walking pace on real handwritten digits. You can follow every multiplication, every error signal and every weight update as it happens, then change where the network starts and see how much that matters.',
    chapters: [
      'The data: seventy thousand handwritten digits',
      'The anatomy of a guess, and of a correction',
      'A network you can hold in your head',
      'The initialization lab',
    ],
  },
}
