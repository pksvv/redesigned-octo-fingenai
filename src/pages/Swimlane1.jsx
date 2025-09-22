import Layout from '../components/Layout'

export default function Swimlane1({ isSlideMode = false }) {
  const content = (
    <div className="text-center h-full flex flex-col">
      {!isSlideMode && (
        <h1 className="text-4xl font-bold text-gray-900 mb-8">
          Swimlane 1 Placeholder
        </h1>
      )}
      <div className="flex-1 flex items-center justify-center">
        <div className="bg-gray-100 rounded-lg p-8 w-full max-w-4xl">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Presentation & Use Cases</h2>
          <p className="text-gray-600 text-lg">
            Presentation & Use Cases content will be added here
          </p>
        </div>
      </div>
    </div>
  )

  if (isSlideMode) {
    return content
  }

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {content}
      </div>
    </Layout>
  )
}