import { Link, useLocation } from 'react-router-dom'

export default function HamburgerDrawer({ isOpen, onClose }) {
  const location = useLocation()

  const navItems = [
    { icon: '🏠', label: 'Home', path: '/' },
    { icon: '📊', label: 'Slideshow', path: '/slideshow' },
    { icon: '🏗️', label: 'Architecture', path: '/architecture' },
    { icon: '📋', label: 'Presentation & Use Cases', path: '/presentation-use-cases' },
    { icon: '🤖', label: 'Agents & Orchestration', path: '/agents-orchestration' },
    { icon: '🗄️', label: 'Data & Integration', path: '/data-integration' },
    { icon: '🧠', label: 'Model Layer', path: '/model-layer' },
    { icon: '🔒', label: 'Infrastructure & Security', path: '/infrastructure-security' },
    { icon: '🗺️', label: 'Roadmap', path: '/roadmap' }
  ]

  const handleItemClick = () => {
    onClose()
  }

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={onClose}
        />
      )}

      {/* Drawer */}
      <div
        className={`fixed top-0 left-0 h-full w-64 bg-dark-blue text-white transform transition-transform duration-300 ease-in-out z-50 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-blue-700">
          <h2 className="text-lg font-semibold">Navigation</h2>
          <button
            onClick={onClose}
            className="p-1 rounded hover:bg-blue-700 transition-colors"
            aria-label="Close navigation"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 py-4">
          <div className="space-y-1">
            {navItems.map((item, index) => {
              const isActive = location.pathname === item.path
              return (
                <Link
                  key={index}
                  to={item.path}
                  onClick={handleItemClick}
                  className={`flex items-center px-4 py-3 text-left hover:bg-blue-700 transition-colors ${
                    isActive ? 'bg-blue-600 border-r-4 border-blue-300' : ''
                  }`}
                >
                  <span className="text-lg mr-3 flex-shrink-0">{item.icon}</span>
                  <span className="text-sm font-medium">{item.label}</span>
                </Link>
              )
            })}
          </div>
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-blue-700">
          <div className="text-xs text-blue-200">
            Finance GenAI Strategy Portal
          </div>
        </div>
      </div>
    </>
  )
}