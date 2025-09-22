import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import TopNavbar from './TopNavbar'
import HamburgerDrawer from './HamburgerDrawer'

export default function Layout({ children }) {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)
  const location = useLocation()

  const toggleDrawer = () => {
    setIsDrawerOpen(!isDrawerOpen)
  }

  const closeDrawer = () => {
    setIsDrawerOpen(false)
  }

  // Get current section name based on route
  const getCurrentSection = () => {
    const path = location.pathname
    const sectionMap = {
      '/': 'Home',
      '/slideshow': 'Slideshow',
      '/architecture': 'Architecture',
      '/presentation-use-cases': 'Presentation & Use Cases',
      '/agents-orchestration': 'Agents & Orchestration',
      '/data-integration': 'Data & Integration',
      '/model-layer': 'Model Layer',
      '/infrastructure-security': 'Infrastructure & Security',
      '/roadmap': 'Roadmap'
    }
    return sectionMap[path] || 'Finance GenAI Strategy Portal'
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Navbar - Fixed */}
      <TopNavbar
        currentSection={getCurrentSection()}
        onToggleDrawer={toggleDrawer}
      />

      {/* Hamburger Drawer */}
      <HamburgerDrawer
        isOpen={isDrawerOpen}
        onClose={closeDrawer}
      />

      {/* Main Content with top padding for fixed navbar */}
      <main className="pt-16 min-h-screen flex flex-col">
        <div className="flex-1">
          {children}
        </div>

        {/* Bottom Strip Footer */}
        <div className="bg-gray-900 text-gray-400 text-sm text-center py-2">
          © 2024 Finance GenAI Strategy Portal. All rights reserved.
        </div>
      </main>
    </div>
  )
}