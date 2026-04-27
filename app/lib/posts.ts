export interface ContentBlock {
  type: 'paragraph' | 'heading' | 'quote' | 'image' | 'list'
  text?: string
  author?: string
  src?: string
  caption?: string
  items?: string[]
}

export interface Post {
  id: string
  slug: string
  title: string
  excerpt: string
  content: ContentBlock[]
  coverImage: string
  category: string
  tags: string[]
  author: {
    name: string
    avatar: string
    bio: string
  }
  date: string
  readTime: string
  featured: boolean
}

export const posts: Post[] = [
  {
    id: '1',
    slug: 'fintech-revolution-kenya',
    title: 'The Fintech Revolution Reshaping Kenya\'s Economy',
    excerpt: 'How mobile money and digital lending are transforming financial inclusion across East Africa.',
    featured: true,
    category: 'Fintech',
    tags: ['Fintech', 'Technology', 'Africa'],
    coverImage: '/mobilemoney.jpg',
    author: {
      name: 'Obli',
      avatar: '/placeholder-user.jpg',
      bio: 'Writer and analyst focused on fintech, agriculture, and sustainable development in Africa.',
    },
    date: '2024-03-15',
    readTime: '8 min read',
    content: [
      {
        type: 'paragraph',
        text: 'Kenya has emerged as the unexpected epicenter of a fintech revolution that is reshaping how millions of Africans access financial services. What began with M-Pesa a decade ago has evolved into a complex ecosystem of mobile money platforms, digital lenders, and blockchain-based services.',
      },
      {
        type: 'heading',
        text: 'The Mobile Money Foundation',
      },
      {
        type: 'paragraph',
        text: 'M-Pesa transformed Kenya by eliminating the need for traditional bank branches. Today, over 50 million Kenyans use mobile money services, compared to just 23 million with bank accounts. This leapfrogging effect has allowed the country to skip entire stages of financial infrastructure development.',
      },
      {
        type: 'quote',
        text: 'Financial inclusion isn\'t just about access—it\'s about building the foundations for economic transformation.',
        author: 'Obli',
      },
      {
        type: 'paragraph',
        text: 'What makes Kenya particularly interesting is not just the adoption of mobile money, but the innovation that has followed. Digital lending platforms like Branch and Tala have used alternative credit scoring models to provide loans to millions who would never qualify for traditional bank credit.',
      },
      {
        type: 'heading',
        text: 'Challenges and Opportunities',
      },
      {
        type: 'paragraph',
        text: 'The rapid growth of fintech in Kenya has created both opportunities and challenges. Regulatory frameworks struggle to keep pace with innovation, and consumer protection remains a critical concern. Yet the momentum is undeniable, with new startups launching monthly and international investors showing increasing interest.',
      },
      {
        type: 'paragraph',
        text: 'As Kenya\'s fintech ecosystem matures, the lessons learned here are being applied across Africa. What happens in Nairobi today will likely shape financial services across the continent tomorrow.',
      },
    ],
  },
  {
    id: '2',
    slug: 'sustainable-agriculture-tech',
    title: 'Can Technology Save African Agriculture?',
    excerpt: 'From soil sensors to AI-powered crop forecasting, agtech startups are betting on data-driven farming.',
    featured: false,
    category: 'Agriculture',
    tags: ['Agriculture', 'Technology', 'Sustainability'],
    coverImage: '/regenerativeagriculture.jpg',
    author: {
      name: 'Obli',
      avatar: '/placeholder-user.jpg',
      bio: 'Writer and analyst focused on fintech, agriculture, and sustainable development in Africa.',
    },
    date: '2024-02-28',
    readTime: '6 min read',
    content: [
      {
        type: 'paragraph',
        text: 'Agriculture remains the backbone of Africa\'s economy, employing hundreds of millions and contributing trillions to GDP. Yet farming productivity across the continent lags far behind global averages, with smallholder farmers using farming methods that haven\'t changed in generations.',
      },
      {
        type: 'paragraph',
        text: 'A new wave of agricultural technology companies is attempting to bridge this gap. These agtech startups are bringing data analytics, IoT sensors, and AI-powered tools to small farmers, promising to increase yields while reducing water usage and environmental impact.',
      },
      {
        type: 'heading',
        text: 'The Data Revolution in Farming',
      },
      {
        type: 'paragraph',
        text: 'Startup companies like Kili Technology and Farmdrive are using satellite imagery and ground-level sensors to help farmers optimize planting, watering, and harvesting. The data collected helps predict crop yields with remarkable accuracy, allowing farmers to make better decisions about resource allocation.',
      },
      {
        type: 'paragraph',
        text: 'The results have been impressive in pilot programs, with some farmers seeing yield increases of 30-40%. But scaling these solutions across millions of smallholder farms in different climates and with varying access to technology remains the central challenge.',
      },
    ],
  },
  {
    id: '3',
    slug: 'climate-adaptation-africa',
    title: 'Climate Adaptation: Africa\'s Most Urgent Challenge',
    excerpt: 'Why the continent faces existential climate risks—and why the world isn\'t paying attention.',
    featured: false,
    category: 'Sustainability',
    tags: ['Climate', 'Sustainability', 'Africa'],
    coverImage: '/climate%20technology.jpg',
    author: {
      name: 'Obli',
      avatar: '/placeholder-user.jpg',
      bio: 'Writer and analyst focused on fintech, agriculture, and sustainable development in Africa.',
    },
    date: '2024-02-10',
    readTime: '7 min read',
    content: [
      {
        type: 'paragraph',
        text: 'Africa contributes less than 4% of global carbon emissions, yet faces the most severe impacts of climate change. This fundamental injustice sits at the heart of global climate negotiations, yet solutions remain elusive.',
      },
      {
        type: 'paragraph',
        text: 'Rising temperatures, changing rainfall patterns, and more frequent extreme weather events are already disrupting agriculture, water supplies, and livelihoods across the continent. The economic costs are staggering—climate change could reduce Africa\'s GDP growth by 5-15% by 2050 if no action is taken.',
      },
      {
        type: 'heading',
        text: 'Adaptation Over Mitigation',
      },
      {
        type: 'paragraph',
        text: 'While global climate policy focuses primarily on mitigation—reducing greenhouse gas emissions—Africa\'s immediate need is adaptation. Building resilient water systems, developing drought-resistant crops, and creating early warning systems for extreme weather are more pressing priorities.',
      },
      {
        type: 'quote',
        text: 'Adaptation is not about accepting defeat. It\'s about building the systems that allow communities to thrive despite climate change.',
        author: 'Obli',
      },
      {
        type: 'paragraph',
        text: 'Several African countries are leading adaptation efforts. Ethiopia\'s community watershed development program has restored millions of acres of degraded land. Rwanda has made climate adaptation a core part of its economic strategy. These examples demonstrate what\'s possible with political will and resources.',
      },
    ],
  },
  {
    id: '4',
    slug: 'digital-identity-africa',
    title: 'The Power and Perils of Digital Identity in Africa',
    excerpt: 'Why digital ID systems could transform access to services—or become tools of surveillance and exclusion.',
    featured: false,
    category: 'Technology',
    tags: ['Technology', 'Digital Rights', 'Africa'],
    coverImage: '/mobilemoney2.jpg',
    author: {
      name: 'Obli',
      avatar: '/placeholder-user.jpg',
      bio: 'Writer and analyst focused on fintech, agriculture, and sustainable development in Africa.',
    },
    date: '2024-01-25',
    readTime: '9 min read',
    content: [
      {
        type: 'paragraph',
        text: 'Over 500 million Africans lack formal proof of identity. Birth certificates are rare in many rural areas. National ID cards are inconsistent across borders. This identity gap creates cascading problems—people can\'t access banking, education, healthcare, or formal employment.',
      },
      {
        type: 'paragraph',
        text: 'Digital identity systems offer a solution. By creating secure, portable, and verifiable digital identities, governments can expand access to services and boost economic inclusion. Several African countries—including Kenya, Ghana, and Rwanda—are piloting or deploying digital ID systems.',
      },
      {
        type: 'heading',
        text: 'Opportunity and Risk',
      },
      {
        type: 'paragraph',
        text: 'The potential benefits are real. A robust digital identity system could unlock access to financial services for millions of unbanked Africans, enabling them to build credit histories and access loans. Schools and health clinics could better track enrollment and health outcomes.',
      },
      {
        type: 'paragraph',
        text: 'But there are serious risks. Digital ID systems could become tools of surveillance, enabling governments to track citizens and suppress dissent. Privacy safeguards are often weak, and data breaches expose sensitive biometric information. Designing digital identity systems that maximize inclusion while protecting privacy remains one of Africa\'s great technical and political challenges.',
      },
    ],
  },
  {
    id: '5',
    slug: 'informal-economy-digitalization',
    title: 'Formalizing the Informal: How Digitalization Empowers Street Vendors',
    excerpt: 'Mobile payment systems are quietly transforming Africa\'s informal economy—with profound implications for taxation and regulation.',
    featured: false,
    category: 'Fintech',
    tags: ['Fintech', 'Informal Economy', 'Africa'],
    coverImage: '/regenerativeagriculture2.jpg',
    author: {
      name: 'Obli',
      avatar: '/placeholder-user.jpg',
      bio: 'Writer and analyst focused on fintech, agriculture, and sustainable development in Africa.',
    },
    date: '2024-01-10',
    readTime: '5 min read',
    content: [
      {
        type: 'paragraph',
        text: 'The informal economy employs over 80% of African workers. Street vendors, small traders, craftspeople, and service providers generate trillions in economic activity each year. Yet most operate outside formal systems, with no access to credit, no ability to prove income, and no protection from economic shocks.',
      },
      {
        type: 'paragraph',
        text: 'Mobile payment systems are changing this equation. As digital payment platforms like M-Pesa, Flutterwave, and others expand, informal traders gain the ability to accept payments electronically, creating a digital record of their economic activity.',
      },
      {
        type: 'heading',
        text: 'The Formalization Effect',
      },
      {
        type: 'paragraph',
        text: 'This shift from cash to digital payments has subtle but powerful effects. Traders who accept digital payments can demonstrate income to banks, qualifying them for loans they would never have accessed before. Governments gain visibility into economic activity, enabling better tax collection and social protection programs.',
      },
      {
        type: 'paragraph',
        text: 'But there\'s a tension here worth noting. Greater visibility can mean greater taxation—something street vendors don\'t always welcome. The challenge is creating systems that bring people into the formal economy while ensuring they benefit, not just governments and corporations.',
      },
    ],
  },
]

export function getPostBySlug(slug: string): Post | undefined {
  return posts.find(post => post.slug === slug)
}

export function getRelatedPosts(post: Post, limit: number = 3): Post[] {
  return posts
    .filter(p => 
      p.id !== post.id && 
      p.tags.some(tag => post.tags.includes(tag))
    )
    .slice(0, limit)
}

export function getPostsByCategory(category: string): Post[] {
  return posts.filter(post => post.category === category)
}

export function getAllCategories(): string[] {
  const categories = new Set(posts.map(post => post.category))
  return Array.from(categories).sort()
}

export function getFeaturedPosts(): Post[] {
  return posts.filter(post => post.featured)
}

export function getLatestPosts(limit: number = 5): Post[] {
  return [...posts]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, limit)
}
