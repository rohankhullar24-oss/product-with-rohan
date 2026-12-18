import { Metadata } from 'next'

export const metadata: Metadata = {
  alternates: { canonical: '/course' },
  title: 'From PRD to Prototype: AI for Product Managers | Product with Rohan',
  description:
    'A self-paced AI course for product managers, in English and Hindi. Learn how LLMs work, then build an AI prototype, an AI PRD and an eval plan. Week 1 is free, and a new week opens every Friday.',
  keywords: ['AI for product managers', 'AI PM course', 'LLM course', 'AI PRD', 'evals', 'Hindi AI course'],
  openGraph: {
    images: ['/og'],
    type: 'website',
    url: 'https://productwithrohan.online/course',
    title: 'From PRD to Prototype: AI for Product Managers',
    description:
      'Self-paced, in English and Hindi. Build an AI prototype, an AI PRD and an eval plan. Week 1 is free.',
  },
}

export default function CourseLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
