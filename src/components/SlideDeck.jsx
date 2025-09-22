import { useEffect } from 'react'
import Slide from './Slide'
import Architecture from '../pages/Architecture'
import Swimlane1 from '../pages/Swimlane1'
import Swimlane2 from '../pages/Swimlane2'
import Swimlane3 from '../pages/Swimlane3'
import Swimlane4 from '../pages/Swimlane4'
import Swimlane5 from '../pages/Swimlane5'
import Roadmap from '../pages/Roadmap'

const slideComponents = {
  Architecture,
  Swimlane1,
  Swimlane2,
  Swimlane3,
  Swimlane4,
  Swimlane5,
  Roadmap
}

export default function SlideDeck({ slides, currentSlide, onSlideChange }) {
  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      onSlideChange(currentSlide + 1)
    }
  }

  const prevSlide = () => {
    if (currentSlide > 0) {
      onSlideChange(currentSlide - 1)
    }
  }

  const goToSlide = (index) => {
    onSlideChange(index)
  }

  // Touch/swipe support
  useEffect(() => {
    let startX = 0
    let endX = 0

    const handleTouchStart = (e) => {
      startX = e.touches[0].clientX
    }

    const handleTouchEnd = (e) => {
      endX = e.changedTouches[0].clientX
      const diff = startX - endX

      if (Math.abs(diff) > 50) { // Minimum swipe distance
        if (diff > 0) {
          nextSlide() // Swipe left - next slide
        } else {
          prevSlide() // Swipe right - previous slide
        }
      }
    }

    const slideContainer = document.getElementById('slide-container')
    if (slideContainer) {
      slideContainer.addEventListener('touchstart', handleTouchStart)
      slideContainer.addEventListener('touchend', handleTouchEnd)
    }

    return () => {
      if (slideContainer) {
        slideContainer.removeEventListener('touchstart', handleTouchStart)
        slideContainer.removeEventListener('touchend', handleTouchEnd)
      }
    }
  }, [currentSlide])

  return (
    <div className="h-full relative overflow-hidden" id="slide-container">
      {/* Slides Container */}
      <div
        className="flex h-full transition-transform duration-300 ease-in-out"
        style={{
          transform: `translateX(-${currentSlide * 100}%)`,
          width: `${slides.length * 100}%`
        }}
      >
        {slides.map((slide, index) => {
          const SlideComponent = slideComponents[slide.component]
          return (
            <div
              key={slide.id}
              className="w-full h-full flex-shrink-0"
              style={{ width: `${100 / slides.length}%` }}
            >
              <Slide title={slide.title}>
                <SlideComponent isSlideMode={true} />
              </Slide>
            </div>
          )
        })}
      </div>

      {/* Custom Navigation Buttons */}
      <div className="absolute bottom-6 right-6 z-10 flex space-x-2">
        <button
          onClick={prevSlide}
          disabled={currentSlide === 0}
          className="bg-white/90 hover:bg-white border border-gray-300 rounded-full p-3 shadow-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <button
          onClick={nextSlide}
          disabled={currentSlide === slides.length - 1}
          className="bg-white/90 hover:bg-white border border-gray-300 rounded-full p-3 shadow-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* Progress Indicator */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-10">
        <div className="bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg">
          <span className="text-sm font-medium text-gray-700">
            Slide {currentSlide + 1} of {slides.length}
          </span>
        </div>
      </div>

      {/* Dots Navigation */}
      <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2 z-10">
        <div className="flex space-x-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition-colors ${
                index === currentSlide ? 'bg-blue-600' : 'bg-white/60 hover:bg-white/80'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}