import financeManager from '../assets/projects/finance-manager.jpg'
import contactManager from '../assets/projects/contact-manager.jpg'
import customVm from '../assets/projects/custom-vm.jpg'

// Newest first. The first project is featured on the Projects page, and the
// first three appear on the home page.
//
// live / github: a full address, or null to leave that link out.
// image: a 2:1 picture, or null to use the network drawing.
// note: optional short text shown beside the links.
export const projects = [
  {
    id: 'backprop-slowly',
    title: 'Backprop, Slowly',
    tools: ['React', 'Vite'],
    summary: 'Interactive essay on how a neural network learns',
    description:
      'An interactive essay that slows a neural network down until you can watch every multiplication, error signal and weight update.',
    live: null, // add the address once nn-visualizer is deployed
    github: 'https://github.com/jadensimmons18/nn-visualizer',
    image: null,
    caption: 'A handwritten 3 passing through the essay’s 49 → 6 → 10 network, before any training.',
  },
  {
    id: 'finance-manager',
    title: 'Finance Manager',
    tools: ['React', 'Express', 'MongoDB'],
    summary: 'Personal budgeting and spending insights',
    description:
      'Log every transaction, review monthly spending, and see which categories take the biggest bite out of your budget.',
    live: null, // was https://g7usercapitalflow.com/login (server not answering, Dec 2026)
    github: 'https://github.com/COP-4331-Summer26/finance-manager-web-app',
    image: financeManager,
    imageAlt: 'Finance Manager dashboard with a ring chart of spending by category',
  },
  {
    id: 'contact-manager',
    title: 'Contact Manager',
    tools: ['PHP', 'MySQL', 'JavaScript'],
    summary: 'Contacts with live search',
    description:
      'Add, edit, search and delete contacts in one place. A full-stack app for keeping your network organized and easy to find.',
    live: null, // was http://contactmanager7.xyz/index.html (server not answering, Dec 2026)
    github: null, // the repository is private
    image: contactManager,
    imageAlt: 'Contact Manager showing a grid of contact cards',
    note: 'Offline for now',
  },
  {
    id: 'custom-vm',
    title: 'Custom VM & Language Parser',
    tools: ['C'],
    summary: 'Compiler pipeline and stack-based virtual machine',
    description:
      'A full compiler pipeline in C: a lexer, a recursive-descent parser and a code generator, feeding a stack-based virtual machine with more than 20 instructions.',
    live: null,
    github: 'https://github.com/jadensimmons18/Custom-Virtual-Machine-Language-Parser',
    image: customVm,
    imageAlt: 'Terminal listing of generated virtual machine instructions',
  },
]
