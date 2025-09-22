export default function TopNavbar({ currentSection, onToggleDrawer }) {
  return (
    <header className="bg-dark-blue text-white h-16 flex items-center justify-between px-4 lg:px-6 z-30 fixed top-0 left-0 right-0 shadow-lg">
      <div className="flex items-center space-x-4">
        <button
          onClick={onToggleDrawer}
          className="p-2 rounded-md hover:bg-blue-700 transition-colors"
          aria-label="Toggle navigation"
        >
          <svg
            className="w-6 h-6 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>

        <h1 className="text-xl lg:text-2xl font-bold text-white">
          Finance GenAI Strategy Portal
        </h1>
      </div>

      <div className="flex items-center">
        <span className="text-sm lg:text-base text-blue-100">
          {currentSection || 'Home'}
        </span>
      </div>
    </header>
  )
}