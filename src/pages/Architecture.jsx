import Layout from '../components/Layout'
import SectionLayout from '../components/SectionLayout'

export default function Architecture({ isSlideMode = false }) {
  const architectureCards = [
    {
      icon: '⚡',
      title: 'Core Services',
      description: 'Microservices architecture with API gateway, service mesh, and orchestration layer for scalable GenAI operations.',
      details: 'Container orchestration, load balancing, service discovery'
    },
    {
      icon: '🔄',
      title: 'Data Flow',
      description: 'Real-time data pipelines connecting legacy systems, data lakes, and GenAI models through event-driven architecture.',
      details: 'Stream processing, ETL pipelines, data synchronization'
    },
    {
      icon: '🛡️',
      title: 'Security Layer',
      description: 'Zero-trust security model with end-to-end encryption, identity management, and compliance monitoring.',
      details: 'OAuth 2.0, mTLS, audit logging, threat detection'
    }
  ]

  const content = (
    <SectionLayout
      title="Architecture"
      subtitle="System architecture and design patterns for GenAI implementation in enterprise financial services"
      icon="🏗️"
      cards={architectureCards}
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