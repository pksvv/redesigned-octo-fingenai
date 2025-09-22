import { Link } from 'react-router-dom'
import Layout from '../components/Layout'

export default function Home() {
  const sections = [
    { title: 'Architecture', path: '/architecture', icon: '🏗️', description: 'System architecture and design patterns' },
    { title: 'Presentation & Use Cases', path: '/presentation-use-cases', icon: '📊', description: 'Business use cases and presentation strategies' },
    { title: 'Agents & Orchestration', path: '/agents-orchestration', icon: '🤖', description: 'AI agent coordination and workflow management' },
    { title: 'Data & Integration', path: '/data-integration', icon: '🗄️', description: 'Data architecture and integration patterns' },
    { title: 'Model Layer', path: '/model-layer', icon: '🧠', description: 'AI model deployment and optimization' },
    { title: 'Infrastructure & Security', path: '/infrastructure-security', icon: '🔒', description: 'Security frameworks and compliance' },
    { title: 'Roadmap', path: '/roadmap', icon: '🗺️', description: 'Implementation timeline and milestones' }
  ]

  return (
    <Layout>
      <div className="bg-dark-blue py-16 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Hero Section */}
          <div className="text-center text-white mb-16">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">
              Finance GenAI Strategy Portal
            </h1>
            <p className="text-xl lg:text-2xl mb-8 max-w-3xl mx-auto text-blue-100">
              Discover the comprehensive strategy and architecture for implementing GenAI solutions in finance
            </p>
          </div>

          {/* Navigation Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sections.map((section, index) => (
              <Link
                key={index}
                to={section.path}
                className="bg-white rounded-lg p-6 shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-105 group"
              >
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4 group-hover:bg-blue-200 transition-colors">
                    <span className="text-2xl">{section.icon}</span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                    {section.title}
                  </h3>
                </div>
                <p className="text-gray-600 text-sm">
                  {section.description}
                </p>
              </Link>
            ))}
          </div>

          {/* Call to Action */}
          <div className="text-center mt-16">
            <p className="text-blue-200 mb-6">
              Explore each section in detail or view as a presentation
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link
                to="/slideshow"
                className="bg-white text-dark-blue px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors flex items-center justify-center"
              >
                📊 Start Slideshow
              </Link>
              <Link
                to="/architecture"
                className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-dark-blue transition-colors"
              >
                Get Started →
              </Link>
            </div>
            <p className="text-blue-300 text-sm mt-4">
              Use the hamburger menu (☰) to navigate between sections
            </p>
          </div>
        </div>
      </div>
    </Layout>
  )
}