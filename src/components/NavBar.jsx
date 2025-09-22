import { Link, useLocation } from 'react-router-dom'

export default function NavBar({ isCollapsed, onToggle }) {
  const location = useLocation()

  const navItems = [
    { icon: '🏠', label: 'Home', path: '/', tooltip: 'Home' },
    { icon: '🏗️', label: 'Architecture', path: '/architecture', tooltip: 'Architecture' },
    { icon: '📊', label: 'Presentation & Use Cases', path: '/presentation-use-cases', tooltip: 'Presentation & Use Cases' },
    { icon: '🤖', label: 'Agents & Orchestration', path: '/agents-orchestration', tooltip: 'Agents & Orchestration' },
    { icon: '🗄️', label: 'Data & Integration', path: '/data-integration', tooltip: 'Data & Integration' },
    { icon: '🧠', label: 'Model Layer', path: '/model-layer', tooltip: 'Model Layer' },
    { icon: '🔒', label: 'Infrastructure & Security', path: '/infrastructure-security', tooltip: 'Infrastructure & Security' },
    { icon: '🗺️', label: 'Roadmap', path: '/roadmap', tooltip: 'Roadmap' }
  ]

  return (
    <nav className={`bg-dark-blue text-white h-full flex flex-col transition-all duration-300 shadow-lg ${
      isCollapsed ? 'w-16' : 'w-64'
    } ${isCollapsed ? 'lg:w-16' : 'lg:w-64'} fixed lg:relative z-30 lg:z-auto`}>
      {/* Toggle Button */}
      <div className="flex items-center justify-between p-4 border-b border-blue-800">
        {!isCollapsed && (
          <span className="text-sm font-semibold text-blue-200">Navigation</span>
        )}
        <button
          onClick={onToggle}
          className="p-1 rounded hover:bg-blue-800 transition-colors hidden lg:block"
          aria-label="Toggle sidebar"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {isCollapsed ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            )}
          </svg>
        </button>
      </div>

      {/* Navigation Items */}
      <div className="flex-1 py-4">
        <div className="space-y-1">
          {navItems.map((item, idx) => {
            const isActive = location.pathname === item.path
            return (
              <div key={idx} className="group relative">
                <Link
                  to={item.path}
                  className={`w-full flex items-center px-4 py-3 text-left hover:bg-blue-700 transition-colors ${
                    isActive ? 'bg-blue-600 border-r-4 border-blue-300' : ''
                  }`}
                >
                  <span className="text-lg mr-3 flex-shrink-0">{item.icon}</span>
                  {!isCollapsed && (
                    <span className="text-sm font-medium truncate">{item.label}</span>
                  )}
                </Link>

                {/* Tooltip for collapsed state */}
                {isCollapsed && (
                  <div className="absolute left-full ml-2 top-1/2 transform -translate-y-1/2 bg-gray-900 text-white text-xs rounded py-1 px-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50">
                    {item.tooltip}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>

      {/* Footer */}
      {!isCollapsed && (
        <div className="p-4 border-t border-blue-800">
          <div className="text-xs text-blue-200">
            Click items to navigate between sections
          </div>
        </div>
      )}
    </nav>
  )
}