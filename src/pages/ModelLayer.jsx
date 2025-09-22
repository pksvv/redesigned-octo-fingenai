import Layout from '../components/Layout'
import SectionLayout from '../components/SectionLayout'

export default function ModelLayer({ isSlideMode = false }) {
  const modelCards = [
    {
      icon: '🎯',
      title: 'GPT LLM APIs',
      description: 'Integration with OpenAI GPT, Claude, and other large language model APIs for advanced natural language processing.',
      details: 'API management, rate limiting, cost optimization, prompt engineering'
    },
    {
      icon: '🛠️',
      title: 'Custom GPTs',
      description: 'Fine-tuned models tailored for specific financial use cases, domain expertise, and regulatory requirements.',
      details: 'Model training, fine-tuning, domain adaptation, validation'
    },
    {
      icon: '👥',
      title: 'Role-Based Copilots',
      description: 'Specialized AI assistants for different roles: analysts, traders, compliance officers, and customer service representatives.',
      details: 'Role-specific training, workflow integration, personalization'
    }
  ]

  const content = (
    <SectionLayout
      title="Model Layer"
      subtitle="AI model deployment, optimization, and lifecycle management strategies for financial services"
      icon="🧠"
      cards={modelCards}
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