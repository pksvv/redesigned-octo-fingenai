import Layout from '../components/Layout'
import SectionLayout from '../components/SectionLayout'

export default function Roadmap({ isSlideMode = false }) {
  const roadmapCards = [
    {
      icon: '🚀',
      title: 'Phase 1: Foundation',
      description: 'Establish infrastructure, governance frameworks, and pilot programs for GenAI implementation in financial services.',
      details: 'Infrastructure setup, team formation, regulatory approval, POC development'
    },
    {
      icon: '⚡',
      title: 'Phase 2: Implementation',
      description: 'Deploy core GenAI capabilities, integrate with existing systems, and launch production-ready solutions.',
      details: 'System integration, user training, performance optimization, risk management'
    },
    {
      icon: '🎯',
      title: 'Phase 3: Scale & Optimize',
      description: 'Scale successful implementations enterprise-wide, optimize performance, and drive continuous innovation.',
      details: 'Enterprise rollout, advanced analytics, innovation programs, market expansion'
    }
  ]

  const content = (
    <SectionLayout
      title="Roadmap"
      subtitle="Implementation timeline, milestones, and graduation funnel for GenAI strategy execution"
      icon="🗺️"
      cards={roadmapCards}
      isSlideMode={isSlideMode}
    />
  )

  if (isSlideMode) {
    return content
  }

  return (
    <Layout>
      {content}
    </Layout>
  )
}