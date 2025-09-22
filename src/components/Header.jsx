export default function Header({ onExit, onNavToggle, isNavCollapsed }) {
  return (
    <header className="bg-white border-b border-gray-200 h-16 flex items-center justify-between px-6 z-20">
      <div className="flex items-center space-x-4">
        <button
          onClick={onNavToggle}
          className="p-2 rounded-md hover:bg-gray-100 transition-colors"
          aria-label="Toggle navigation"
        >
          <svg
            className="w-6 h-6 text-gray-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {isNavCollapsed ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            )}
          </svg>
        </button>

        <h1 className="text-xl font-semibold text-gray-900">
          Finance GenAI Strategy Portal
        </h1>
      </div>

      <button
        onClick={onExit}
        className="flex items-center space-x-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-md transition-colors"
      >
        <svg
          className="w-4 h-4 text-gray-600"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M10 19l-7-7m0 0l7-7m-7 7h18"
          />
        </svg>
        <span className="text-gray-600 font-medium">Exit</span>
      </button>
    </header>
  )
}