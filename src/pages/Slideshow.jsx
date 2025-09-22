import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

export default function Slideshow() {
  const [currentSlide, setCurrentSlide] = useState(0)

  const slides = [
    {
      title: 'Finance GenAI Strategy Portal',
      content: 'Welcome to the comprehensive strategy and architecture guide for implementing GenAI solutions in finance.',
      type: 'title'
    },
    {
      title: 'Architecture Overview',
      content: 'System architecture and design patterns for GenAI implementation in enterprise financial services.',
      type: 'content'
    },
    {
      title: 'Presentation & Use Cases',
      content: 'Business use cases and presentation strategies for GenAI adoption in financial institutions.',
      type: 'content'
    },
    {
      title: 'Agents & Orchestration',
      content: 'AI agent coordination and workflow management for complex financial processes.',
      type: 'content'
    },
    {
      title: 'Data & Integration',
      content: 'Data architecture and integration patterns for GenAI systems in financial environments.',
      type: 'content'
    },
    {
      title: 'Model Layer',
      content: 'AI model deployment, optimization, and lifecycle management strategies.',
      type: 'content'
    },
    {
      title: 'Infrastructure & Security',
      content: 'Security frameworks, compliance, and infrastructure requirements for enterprise GenAI.',
      type: 'content'
    },
    {
      title: 'Roadmap',
      content: 'Implementation timeline, milestones, and graduation funnel for GenAI strategy execution.',
      type: 'content'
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

  return (
    <div className="min-h-screen bg-dark-blue text-white flex flex-col">
      {/* Top Bar with Exit */}
      <div className="flex justify-between items-center p-6">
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
      <div className="flex-1 flex items-center justify-center px-8">
        <div className="max-w-4xl mx-auto text-center">
          {currentSlideData.type === 'title' ? (
            <>
              <h1 className="text-5xl lg:text-7xl font-bold mb-8">
                {currentSlideData.title}
              </h1>
              <p className="text-xl lg:text-2xl text-blue-100 mb-12">
                {currentSlideData.content}
              </p>
            </>
          ) : (
            <>
              <h1 className="text-4xl lg:text-6xl font-bold mb-8">
                {currentSlideData.title}
              </h1>
              <div className="bg-white/10 rounded-lg p-8 mb-8">
                <p className="text-lg lg:text-xl text-blue-50">
                  {currentSlideData.content}
                </p>
              </div>
              <div className="bg-white/5 rounded-lg p-6">
                <p className="text-blue-200 text-sm">
                  Content for {currentSlideData.title} will appear here. This section will include detailed information about this aspect of the GenAI strategy.
                </p>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Navigation Controls */}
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
  )
}