import Layout from '../components/Layout'
import SectionLayout from '../components/SectionLayout'

export default function PresentationUseCases({ isSlideMode = false }) {
  const useCaseCards = [
    {
      icon: '🤝',
      title: 'Customer Service Automation',
      description: 'AI-powered chatbots and virtual assistants for 24/7 customer support, query resolution, and personalized financial guidance.',
      details: 'Natural language processing, sentiment analysis, escalation workflows'
    },
    {
      icon: '⚖️',
      title: 'Risk Assessment & Compliance',
      description: 'Automated risk scoring, regulatory compliance monitoring, and real-time fraud detection using machine learning models.',
      details: 'AML monitoring, KYC automation, credit risk modeling'
    },
    {
      icon: '📈',
      title: 'Investment Research & Analysis',
      description: 'GenAI-powered market analysis, portfolio optimization, and automated research report generation for investment decisions.',
      details: 'Market sentiment analysis, algorithmic trading, ESG scoring'
    }
  ]

  const content = (
    <SectionLayout
      title="Presentation & Use Cases"
      subtitle="Business use cases and presentation strategies for GenAI adoption in financial institutions"
      icon="📋"
      cards={useCaseCards}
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