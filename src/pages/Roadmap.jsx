import Layout from '../components/Layout'

export default function Roadmap({ isSlideMode = false }) {
  const content = (
    <div className="p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Roadmap
          </h1>
          <p className="text-gray-600">
            Implementation timeline, milestones, and graduation funnel for GenAI strategy
          </p>
        </div>

        {/* Timeline Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {/* Phase 1 */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mr-3">
                <span className="text-blue-600 text-lg">🚀</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900">Phase 1: Foundation</h3>
            </div>
            <p className="text-gray-600 mb-4">
              Content for Roadmap will appear here
            </p>
            <div className="bg-gray-50 p-3 rounded text-sm text-gray-500">
              Placeholder for foundation phase details
            </div>
          </div>

          {/* Phase 2 */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center mr-3">
                <span className="text-green-600 text-lg">⚡</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900">Phase 2: Implementation</h3>
            </div>
            <p className="text-gray-600 mb-4">
              Content for Roadmap will appear here
            </p>
            <div className="bg-gray-50 p-3 rounded text-sm text-gray-500">
              Placeholder for implementation milestones
            </div>
          </div>

          {/* Phase 3 */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center mr-3">
                <span className="text-purple-600 text-lg">🎯</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900">Phase 3: Scale</h3>
            </div>
            <p className="text-gray-600 mb-4">
              Content for Roadmap will appear here
            </p>
            <div className="bg-gray-50 p-3 rounded text-sm text-gray-500">
              Placeholder for scaling strategy
            </div>
          </div>
        </div>

        {/* Graduation Funnel */}
        <div className="mt-8">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              Graduation Funnel
            </h2>
            <div className="prose max-w-none text-gray-600">
              <p className="mb-4">
                Content for Roadmap will appear here. This section will detail the graduation funnel and implementation timeline for GenAI initiatives.
              </p>
              <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-semibold text-gray-800 mb-2">Key Milestones:</h4>
                <ul className="list-disc list-inside space-y-1 text-sm text-gray-600">
                  <li>Proof of concept development and validation</li>
                  <li>Pilot program launch and iteration</li>
                  <li>Production deployment and monitoring</li>
                  <li>Full-scale enterprise integration</li>
                </ul>
              </div>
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