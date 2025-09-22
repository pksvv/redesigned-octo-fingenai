import Layout from '../components/Layout'
import SectionLayout from '../components/SectionLayout'

export default function DataIntegration({ isSlideMode = false }) {
  const dataCards = [
    {
      icon: '📊',
      title: 'Structured Data',
      description: 'Integration of relational databases, data warehouses, and transactional systems with real-time ETL pipelines.',
      details: 'SQL databases, data marts, OLTP/OLAP systems'
    },
    {
      icon: '📄',
      title: 'Unstructured Data',
      description: 'Processing and analysis of documents, emails, PDFs, and multimedia content using advanced NLP and computer vision.',
      details: 'Document processing, OCR, text extraction, multimedia analysis'
    },
    {
      icon: '🕸️',
      title: 'Knowledge Graphs',
      description: 'Semantic data modeling and relationship mapping for enhanced AI understanding and reasoning capabilities.',
      details: 'Entity relationships, ontologies, semantic search, graph databases'
    }
  ]

  const content = (
    <SectionLayout
      title="Data & Integration"
      subtitle="Data architecture and integration patterns for GenAI systems in financial environments"
      icon="🗄️"
      cards={dataCards}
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