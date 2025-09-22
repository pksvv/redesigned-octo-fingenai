import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Header from './Header'
import NavBar from './NavBar'
import SlideDeck from './SlideDeck'

export default function MainApplication() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isNavCollapsed, setIsNavCollapsed] = useState(false)
  const navigate = useNavigate()

  const slides = [
    { id: 'architecture', title: 'Architecture Diagram', component: 'Architecture' },
    { id: 'swimlane1', title: 'Presentation & Use Cases', component: 'Swimlane1' },
    { id: 'swimlane2', title: 'Agents & Orchestration', component: 'Swimlane2' },
    { id: 'swimlane3', title: 'Data & Integration', component: 'Swimlane3' },
    { id: 'swimlane4', title: 'Model Layer', component: 'Swimlane4' },
    { id: 'swimlane5', title: 'Infrastructure & Security', component: 'Swimlane5' },
    { id: 'roadmap', title: 'Roadmap', component: 'Roadmap' }
  ]

  const handleSlideChange = (index) => {
    setCurrentSlide(index)
  }

  const handleNavToggle = () => {
    setIsNavCollapsed(!isNavCollapsed)
  }

  const handleExit = () => {
    navigate('/')
  }

  const handleNavItemClick = (slideIndex) => {
    setCurrentSlide(slideIndex)
  }

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'ArrowLeft' && currentSlide > 0) {
        setCurrentSlide(currentSlide - 1)
      } else if (event.key === 'ArrowRight' && currentSlide < slides.length - 1) {
        setCurrentSlide(currentSlide + 1)
      } else if (event.key === 'Escape') {
        handleExit()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [currentSlide, slides.length])

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      <Header
        onExit={handleExit}
        onNavToggle={handleNavToggle}
        isNavCollapsed={isNavCollapsed}
      />

      <div className="flex flex-1 overflow-hidden">
        <NavBar
          isCollapsed={isNavCollapsed}
          slides={slides}
          currentSlide={currentSlide}
          onNavItemClick={handleNavItemClick}
        />

        <div className="flex-1">
          <SlideDeck
            slides={slides}
            currentSlide={currentSlide}
            onSlideChange={handleSlideChange}
          />
        </div>
      </div>
    </div>
  )
}