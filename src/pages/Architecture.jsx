import Layout from '../components/Layout'

export default function Architecture({ isSlideMode = false }) {
  const content = (
    <div className="p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Architecture Diagram
          </h1>
          <p className="text-gray-600">
            System architecture and design patterns for GenAI implementation
          </p>
        </div>

        {/* Architecture Diagram */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 mb-8">
          <div className="bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg h-96 flex items-center justify-center">
            <div className="text-center">
              <span className="text-4xl mb-4 block">🏗️</span>
              <p className="text-gray-600 text-lg font-medium">
                SVG Architecture Diagram Placeholder
              </p>
              <p className="text-gray-500 text-sm mt-2">
                Content for Architecture will appear here
              </p>
            </div>
          </div>
        </div>

        {/* Architecture Components */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {/* Component Card 1 */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mr-3">
                <span className="text-blue-600 text-lg">⚡</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900">Core Services</h3>
            </div>
            <p className="text-gray-600 mb-4">
              Content for Architecture will appear here
            </p>
            <div className="bg-gray-50 p-3 rounded text-sm text-gray-500">
              Placeholder for core service details
            </div>
          </div>

          {/* Component Card 2 */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center mr-3">
                <span className="text-green-600 text-lg">🔄</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900">Data Flow</h3>
            </div>
            <p className="text-gray-600 mb-4">
              Content for Architecture will appear here
            </p>
            <div className="bg-gray-50 p-3 rounded text-sm text-gray-500">
              Placeholder for data flow patterns
            </div>
          </div>

          {/* Component Card 3 */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center mr-3">
                <span className="text-purple-600 text-lg">🛡️</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900">Security Layer</h3>
            </div>
            <p className="text-gray-600 mb-4">
              Content for Architecture will appear here
            </p>
            <div className="bg-gray-50 p-3 rounded text-sm text-gray-500">
              Placeholder for security architecture
            </div>
          </div>
        </div>
      </div>
    </div>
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