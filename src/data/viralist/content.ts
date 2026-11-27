import type { CaseStudyImage } from '../projectCaseStudy'

const assetRoot = 'projects/viralist'

export const viralistMedia = {
  logo: `${assetRoot}/branding/logo.png`,
  poster: `${assetRoot}/branding/brand-poster.png`,
  heroArtwork: undefined as CaseStudyImage | undefined,
  // Supply an approved public-relative asset path before publishing a business visual.
  businessArtwork: undefined as CaseStudyImage | undefined,
}

interface ProductFeature {
  title: string
  description: string
  image: CaseStudyImage
  displaySrc: string
}

export const viralistProduct: readonly ProductFeature[] = [
  {
    title: 'Onboarding', description: 'The welcome screen introduces the exchange: discover local spots, complete social tasks, and earn rewards.',
    displaySrc: `${assetRoot}/screenshots/display/onboarding.png`,
    image: { src: `${assetRoot}/screenshots/onboarding.png`, alt: 'Viralist promotional artwork showing the welcome screen, with sign-up and sign-in buttons.', caption: 'The 1.2k badges are illustrative design elements.' },
  },
  {
    title: 'Local business discovery', description: 'The Post & Earn view brings local businesses and available social media tasks into one browsable list.',
    displaySrc: `${assetRoot}/screenshots/display/discover-businesses.png`,
    image: { src: `${assetRoot}/screenshots/discover-businesses.png`, alt: 'Viralist promotional artwork showing a list of businesses and social media tasks.', caption: 'Example business and task listings in promotional artwork.' },
  },
  {
    title: 'Category-based exploration', description: 'Categories such as brunch, coffee, and hidden gems help customers discover experiences that fit their interests.',
    displaySrc: `${assetRoot}/screenshots/display/explore-categories.png`,
    image: { src: `${assetRoot}/screenshots/explore-categories.png`, alt: 'Viralist promotional artwork showing the Explore screen with categories including brunch and coffee.' },
  },
  {
    title: 'Task completion and rewards', description: 'A task shows what to post, the social platform and content format, and the reward available for completing it.',
    displaySrc: `${assetRoot}/screenshots/display/submit-task.png`,
    image: { src: `${assetRoot}/screenshots/submit-task.png`, alt: 'Viralist promotional artwork showing an example Instagram Stories task and reward.', caption: 'The example task and reward illustrate the workflow.' },
  },
]

export const viralist = {
  role: 'Co-Founder & Full-Stack Engineer',
  instagram: 'https://www.instagram.com/viralist.live/',
  description: 'Connecting local businesses with the people who love them.',
  metadata: [
    ['Role', 'Co-Founder & Full-Stack Engineer'],
    ['Location', 'Madison, Wisconsin'],
    ['Focus', 'Software Engineering, Product & Entrepreneurship'],
    ['Platforms', 'Web and iOS'],
  ],
  problem: {
    title: 'People love sharing their favorite places. Businesses struggle to get noticed.',
    paragraphs: [
      "Whether it’s grabbing coffee with friends, going out for dinner, or discovering a new brunch spot, people naturally share their experiences on social media. Meanwhile, local businesses struggle to market themselves, attract new customers, and generate authentic online content.",
      'We saw an opportunity to bridge that gap. People were already sharing experiences they enjoyed, and local businesses needed authentic ways to get noticed.',
    ],
  },
  solution: {
    title: 'You’re already posting your dinner. Why not get rewarded for it?',
    description: 'Viralist connects local businesses with everyday customers, rewarding them for sharing experiences on social media. Customers discover new places, post what they love, and earn rewards, while businesses gain opportunities for authentic customer-generated content and word-of-mouth marketing.',
    line: 'Everyday experiences. Real rewards. Authentic marketing.',
  },
  marketplace: [
    { title: 'Local businesses', items: ['Create social media campaigns.', 'Offer rewards for customer-generated content.', 'Encourage authentic local engagement.', 'Reach potential customers through community-driven marketing.'] },
    { title: 'Everyday customers', items: ['Discover local businesses.', 'Complete social media tasks.', 'Earn rewards.', 'Explore new experiences.'] },
  ],
  growth: {
    intro: 'Building Viralist meant going beyond software development. It involved direct conversations with local business owners, demonstrating the product, acquiring partnerships, understanding customer behavior and learning what it takes to grow a two-sided marketplace.',
    areas: [
      { title: 'Business partnerships', description: 'Direct outreach, relationship building and partnership development.' },
      { title: 'Go-to-market strategy', description: 'Campus marketing, in-store activations, flyers, tabling and direct business engagement.' },
      { title: 'Customer acquisition', description: 'Introducing customers to the platform and growing the local marketplace.' },
      { title: 'Product analytics', description: 'Using user behavior and platform data to guide product decisions.' },
    ],
  },
  stack: [
    { title: 'Web frontend', tools: ['React', 'TypeScript'] },
    { title: 'Mobile application', tools: ['iOS'] },
    { title: 'Backend and data', tools: ['Supabase', 'PostgreSQL'] },
    { title: 'Social integration', tools: ['Instagram Graph API'] },
    { title: 'Analytics', tools: ['SQL', 'Excel'] },
  ],
  contributions: [
    { title: 'Software Engineer', items: ['Co-developed the web platform.', 'Worked with React, TypeScript, Supabase and PostgreSQL.', 'Contributed to mobile application development.', 'Worked on user-facing marketplace functionality and social media integration.'] },
    { title: 'Product Builder', items: ['Translated business and customer feedback into product features.', 'Developed customer and business workflows.', 'Iterated on onboarding and engagement.', 'Helped shape the product direction.'] },
    { title: 'Business Developer', items: ['Conducted direct outreach to local businesses.', 'Demonstrated the platform to potential partners.', 'Contributed to partnership acquisition.', 'Supported customer acquisition and marketing initiatives.'] },
    { title: 'Data Analyst', items: ['Used SQL and Excel to analyze user behavior.', 'Monitored platform adoption and engagement.', 'Used available data to support product decisions.'] },
  ],
  reflection: [
    'Getting people to sign up is one challenge. Getting them to come back and consistently use the product is another.',
    'A two-sided marketplace needs businesses and customers to adopt it together. Direct, in-person outreach was more effective for us than relying solely on cold emails. Bringing in users was only the beginning. Encouraging people to return and create social content repeatedly was a separate challenge.',
    'Viralist taught me that building technology is only one part of building a business. Distribution, customer behavior, incentives and retention matter just as much.',
  ],
  closing: 'Building a product is engineering. Building something people repeatedly use is entrepreneurship.',
}
