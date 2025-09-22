import Layout from '../components/Layout'
import SectionLayout from '../components/SectionLayout'

export default function InfrastructureSecurity({ isSlideMode = false }) {
  const securityCards = [
    {
      icon: '🛡️',
      title: 'Zero-Trust Architecture',
      description: 'Implementation of zero-trust security model with continuous verification, least privilege access, and micro-segmentation.',
      details: 'Identity verification, network segmentation, continuous monitoring'
    },
    {
      icon: '🔐',
      title: 'Data Encryption & Privacy',
      description: 'End-to-end encryption for data at rest and in transit, with advanced privacy protection and anonymization techniques.',
      details: 'AES-256 encryption, key management, data masking, differential privacy'
    },
    {
      icon: '📋',
      title: 'Regulatory Compliance',
      description: 'Comprehensive compliance framework covering SOX, PCI DSS, GDPR, and financial industry regulations.',
      details: 'Audit trails, compliance reporting, regulatory monitoring, risk assessment'
    }
  ]

  const content = (
    <SectionLayout
      title="Infrastructure & Security"
      subtitle="Enterprise infrastructure, security frameworks, and compliance strategies for GenAI systems"
      icon="🔒"
      cards={securityCards}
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