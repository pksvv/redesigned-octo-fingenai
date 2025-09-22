import Layout from '../components/Layout'

export default function PresentationUseCases() {
  return (
    <Layout>
      <div className="p-6 lg:p-8">
        <div className="max-w-7xl mx-auto">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Presentation & Use Cases
            </h1>
            <p className="text-gray-600">
              Explore GenAI use cases and presentation strategies for financial services
            </p>
          </div>

          {/* Content Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {/* Placeholder Card 1 */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mr-3">
                  <span className="text-blue-600 text-lg">📊</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900">Use Case Overview</h3>
              </div>
              <p className="text-gray-600 mb-4">
                Content for Presentation & Use Cases will appear here
              </p>
              <div className="bg-gray-50 p-3 rounded text-sm text-gray-500">
                Placeholder for detailed use case information
              </div>
            </div>

            {/* Placeholder Card 2 */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center mr-3">
                  <span className="text-green-600 text-lg">🎯</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900">Business Value</h3>
              </div>
              <p className="text-gray-600 mb-4">
                Content for Presentation & Use Cases will appear here
              </p>
              <div className="bg-gray-50 p-3 rounded text-sm text-gray-500">
                Placeholder for business value metrics
              </div>
            </div>

            {/* Placeholder Card 3 */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center mr-3">
                  <span className="text-purple-600 text-lg">💡</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900">Implementation</h3>
              </div>
              <p className="text-gray-600 mb-4">
                Content for Presentation & Use Cases will appear here
              </p>
              <div className="bg-gray-50 p-3 rounded text-sm text-gray-500">
                Placeholder for implementation details
              </div>
            </div>
          </div>

          {/* Additional Content Section */}
          <div className="mt-8">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">
                Detailed Analysis
              </h2>
              <div className="prose max-w-none text-gray-600">
                <p className="mb-4">
                  Content for Presentation & Use Cases will appear here. This section will include comprehensive details about GenAI use cases in financial services.
                </p>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-gray-800 mb-2">Key Areas:</h4>
                  <ul className="list-disc list-inside space-y-1 text-sm text-gray-600">
                    <li>Customer service automation</li>
                    <li>Risk assessment and compliance</li>
                    <li>Investment research and analysis</li>
                    <li>Fraud detection and prevention</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}