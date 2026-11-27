export interface FAQ {
  id: string
  question: string
  answer: string
  reaction?: 'heart' | 'star'
  category?: 'Background' | 'Projects' | 'Work' | 'Contact'
}

export const messages: readonly FAQ[] = [
  {
    id: 'what-you-do',
    question: 'So, what exactly do you do?',
    answer: "I study Computer Science and Personal Finance at UW–Madison. I'm interested in the intersection of technology, business and finance, particularly building technology that solves real-world problems.",
    category: 'Background',
  },
  {
    id: 'why-cs-and-finance',
    question: 'Why computer science AND finance?',
    answer: 'I enjoy understanding how businesses work just as much as I enjoy building technology. Combining the two allows me to approach problems from both a technical and business perspective.',
    reaction: 'heart',
    category: 'Background',
  },
  {
    id: 'startup',
    question: 'Have you ever built a startup?',
    answer: 'Yes! I co-founded Viralist, a platform connecting local businesses with customers through incentivized social media content.',
    category: 'Projects',
  },
  {
    id: 'building-now',
    question: 'What are you building right now?',
    answer: "I'm currently building a tool that enables AI agents to communicate across different platforms, allowing assistants like ChatGPT and Claude to exchange information and collaborate across users. I'm particularly interested in AI interoperability and how independent agents can work together to solve problems.",
    reaction: 'star',
    category: 'Projects',
  },
  {
    id: 'interesting-problems',
    question: 'What kind of problems excite you?',
    answer: 'Problems where technology can simplify something complicated, improve how people work or turn an ambitious idea into something genuinely useful.',
    category: 'Work',
  },
  {
    id: 'next-opportunity',
    question: 'What are you looking for next?',
    answer: 'Opportunities where I can combine technical problem-solving, analytical thinking and entrepreneurship while continuing to build meaningful products.',
    category: 'Work',
  },
  {
    id: 'collaboration',
    question: 'What makes you a good collaborator?',
    answer: 'A note on collaboration is coming soon.',
    category: 'Work',
  },
  {
    id: 'coffee',
    question: 'Can we grab a coffee?',
    answer: "Absolutely! Let's connect.",
    reaction: 'heart',
    category: 'Contact',
  },
]
