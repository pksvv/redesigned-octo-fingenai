import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import SectionLayout from '../components/SectionLayout'
import Architecture from './Architecture'
import PresentationUseCases from './PresentationUseCases'
import AgentsOrchestration from './AgentsOrchestration'
import DataIntegration from './DataIntegration'
import ModelLayer from './ModelLayer'
import InfrastructureSecurity from './InfrastructureSecurity'
import Roadmap from './Roadmap'

export default function Slideshow() {
  const [currentSlide, setCurrentSlide] = useState(0)

  const slides = [
    {
      title: 'Finance GenAI Strategy Portal',
      subtitle: 'Welcome to the comprehensive strategy and architecture guide for implementing GenAI solutions in finance.',
      icon: '🏦',
      type: 'home'
    },
    {
      component: Architecture,
      type: 'section'
    },
    {
      component: PresentationUseCases,
      type: 'section'
    },
    {
      component: AgentsOrchestration,
      type: 'section'
    },
    {
      component: DataIntegration,
      type: 'section'
    },
    {
      component: ModelLayer,
      type: 'section'
    },
    {
      component: InfrastructureSecurity,
      type: 'section'
    },
    {
      component: Roadmap,
      type: 'section'
    }
  ]

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  const goToSlide = (index) => {
    setCurrentSlide(index)
  }

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'ArrowRight' || event.key === ' ') {
        event.preventDefault()
        nextSlide()
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault()
        prevSlide()
      } else if (event.key === 'Escape') {
        // Could navigate back to home or stay on slideshow
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  const currentSlideData = slides[currentSlide]

  const renderSlideContent = () => {
    if (currentSlideData.type === 'home') {
      return (
        <SectionLayout
          title={currentSlideData.title}
          subtitle={currentSlideData.subtitle}
          icon={currentSlideData.icon}
          cards={[]}
          isSlideMode={true}
        />
      )
    } else if (currentSlideData.type === 'section') {
      const Component = currentSlideData.component
      return <Component isSlideMode={true} />
    }
  }

  return (
    <div className="min-h-screen bg-dark-blue text-white relative">
      {/* Top Bar with Exit */}
      <div className="absolute top-0 left-0 right-0 z-10 flex justify-between items-center p-6">
        <div className="text-sm text-blue-200">
          Finance GenAI Strategy Portal - Slideshow Mode
        </div>
        <Link
          to="/"
          className="bg-white/10 hover:bg-white/20 px-4 py-2 rounded-md text-sm transition-colors"
        >
          Exit Slideshow
        </Link>
      </div>

      {/* Main Slide Content */}
      <div className="relative">
        {renderSlideContent()}
      </div>

      {/* Navigation Controls */}
      <div className="absolute bottom-0 left-0 right-0 z-10">
        <div className="flex justify-between items-center p-6">
          {/* Previous Button */}
          <button
            onClick={prevSlide}
            disabled={currentSlide === 0}
            className="flex items-center space-x-2 bg-white/10 hover:bg-white/20 disabled:bg-white/5 disabled:opacity-50 px-4 py-2 rounded-md transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>Previous</span>
          </button>

          {/* Slide Indicators */}
          <div className="flex items-center space-x-4">
            <div className="flex space-x-2">
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    index === currentSlide ? 'bg-white' : 'bg-white/30 hover:bg-white/50'
                  }`}
                />
              ))}
            </div>
            <div className="text-sm text-blue-200">
              {currentSlide + 1} / {slides.length}
            </div>
          </div>

          {/* Next Button */}
          <button
            onClick={nextSlide}
            disabled={currentSlide === slides.length - 1}
            className="flex items-center space-x-2 bg-white/10 hover:bg-white/20 disabled:bg-white/5 disabled:opacity-50 px-4 py-2 rounded-md transition-colors"
          >
            <span>Next</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Keyboard Instructions */}
        <div className="text-center pb-4">
          <p className="text-xs text-blue-300">
            Use arrow keys or space bar to navigate • Press Escape or click Exit to return
          </p>
        </div>
      </div>
    </div>
  )
}