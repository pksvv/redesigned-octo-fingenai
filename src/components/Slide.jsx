export default function Slide({ title, children, notes }) {
  return (
    <div className="h-full w-full flex flex-col bg-white">
      {/* Title Section */}
      <div className="bg-gray-50 border-b border-gray-200 py-6 px-8">
        <h1 className="text-3xl font-bold text-gray-900 text-center">
          {title}
        </h1>
      </div>

      {/* Main Content Section */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-6xl">
          {children}
        </div>
      </div>

      {/* Notes Section */}
      {notes && (
        <div className="bg-gray-50 border-t border-gray-200 p-6">
          <div className="max-w-6xl mx-auto">
            <h3 className="text-sm font-semibold text-gray-700 mb-2">Notes:</h3>
            <p className="text-sm text-gray-600">{notes}</p>
          </div>
        </div>
      )}
    </div>
  )
}