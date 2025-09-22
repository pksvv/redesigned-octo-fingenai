import Layout from '../components/Layout'
import SectionLayout from '../components/SectionLayout'

export default function AgentsOrchestration({ isSlideMode = false }) {
  const agentCards = [
    {
      icon: '🤖',
      title: 'Multi-Agent Systems',
      description: 'Coordinated AI agents working together on complex financial workflows, with specialized roles and communication protocols.',
      details: 'Agent coordination, task delegation, conflict resolution'
    },
    {
      icon: '🔄',
      title: 'Workflow Orchestration',
      description: 'Automated workflow management with dynamic task routing, state management, and exception handling for financial processes.',
      details: 'Process automation, state machines, error recovery'
    },
    {
      icon: '📊',
      title: 'Performance Monitoring',
      description: 'Real-time monitoring of agent performance, resource utilization, and workflow efficiency with automated optimization.',
      details: 'SLA monitoring, resource scaling, performance analytics'
    }
  ]

  const content = (
    <SectionLayout
      title="Agents & Orchestration"
      subtitle="AI agent coordination and workflow management for complex financial processes and operations"
      icon="🤖"
      cards={agentCards}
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