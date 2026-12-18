import { Metadata } from 'next'

export const metadata: Metadata = {
  alternates: { canonical: '/course' },
  title: { absolute: 'AI Course for Product Managers | PRD to Prototype' },
  description:
    'Self-paced AI course for product managers, with tutorials in English and videos in English and Hindi. Learn how LLMs work, then build an AI prototype, an AI PRD and an eval plan. Week 1 is free.',
  keywords: ['AI for product managers', 'AI PM course', 'AI course for product managers', 'AI product management course India', 'LLM course', 'AI PRD', 'evals'],
  openGraph: {
    images: ['/og'],
    type: 'website',
    url: 'https://productwithrohan.online/course',
    title: 'From PRD to Prototype: AI for Product Managers',
    description:
      'Self-paced, with tutorials in English and videos in English and Hindi. Build an AI prototype, an AI PRD and an eval plan. Week 1 is free.',
  },
}

export default function CourseLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
