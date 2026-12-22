// The starting projects. The live site reads projects from the database; this copy
// is shown before the database is set up, or if it cannot be reached.
//
// image: an address, 'network' for the network drawing, or null for none.
export const projects = [
  {
    id: 'introduction-to-neural-networks',
    title: 'Introduction to neural networks',
    tools: ['React', 'Vite'],
    category: 'Interactive essay',
    topics: ['Machine learning', 'AI', 'Neural networks', 'Backpropagation', 'Education', 'Data visualization', 'JavaScript'],
    description:
      'An interactive essay that slows a neural network down until you can watch every multiplication, error signal and weight update.',
    live: '/articles/introduction-to-neural-networks/',
    github: 'https://github.com/jadensimmons18/nn-visualizer',
    image: 'network',
  },
  {
    id: 'finance-manager',
    title: 'Finance Manager',
    tools: ['React', 'Express', 'MongoDB'],
    category: 'Web app',
    topics: ['Full-stack', 'Finance', 'Budgeting', 'Money', 'Spending'],
    description:
      'Log every transaction, review monthly spending, and see which categories take the biggest bite out of your budget.',
    live: null, // was https://g7usercapitalflow.com/login (server not answering, Dec 2026)
    github: 'https://github.com/COP-4331-Summer26/finance-manager-web-app',
    image: '/projects/finance-manager.jpg',
    image_alt: 'Finance Manager dashboard with a ring chart of spending by category',
  },
  {
    id: 'contact-manager',
    title: 'Contact Manager',
    tools: ['PHP', 'MySQL', 'JavaScript'],
    category: 'Web app',
    topics: ['Full-stack', 'Contacts', 'Address book', 'CRUD'],
    description:
      'Add, edit, search and delete contacts in one place. A full-stack app for keeping your network organized and easy to find.',
    live: null, // was http://contactmanager7.xyz/index.html (server not answering, Dec 2026)
    github: null, // the repository is private
    image: '/projects/contact-manager.jpg',
    image_alt: 'Contact Manager showing a grid of contact cards',
    note: 'Offline for now',
  },
  {
    id: 'custom-vm',
    title: 'Custom VM & Language Parser',
    tools: ['C'],
    category: 'Systems programming',
    topics: ['Compilers', 'Virtual machine', 'VM', 'Lexer', 'Parser', 'Programming languages'],
    description:
      'A full compiler pipeline in C: a lexer, a recursive-descent parser and a code generator, feeding a stack-based virtual machine with more than 20 instructions.',
    live: null,
    github: 'https://github.com/jadensimmons18/Custom-Virtual-Machine-Language-Parser',
    image: '/projects/custom-vm.jpg',
    image_alt: 'Terminal listing of generated virtual machine instructions',
  },
]
