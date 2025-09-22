export default function SectionLayout({ title, subtitle, icon, cards = [], isSlideMode = false }) {
  return (
    <div className={`${isSlideMode ? 'min-h-screen' : 'min-h-[calc(100vh-4rem)]'} bg-dark-blue text-white flex flex-col`}>
      <div className="flex-1 py-12 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Heading Area */}
          <div className="text-center mb-12">
            <div className="mb-6">
              <div className="text-6xl lg:text-8xl mb-4">
                {icon}
              </div>
            </div>
            <h1 className="text-4xl lg:text-6xl font-bold text-white mb-4">
              {title}
            </h1>
            <p className="text-xl lg:text-2xl text-gray-300 max-w-4xl mx-auto">
              {subtitle}
            </p>
          </div>

          {/* Cards Grid */}
          {cards.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {cards.map((card, index) => (
                <div
                  key={index}
                  className="bg-white text-gray-900 rounded-lg shadow-lg p-6 hover:shadow-xl hover:scale-105 transition-all duration-200"
                >
                  <div className="flex items-center mb-4">
                    {card.icon && (
                      <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
                        <span className="text-blue-600 text-lg">{card.icon}</span>
                      </div>
                    )}
                    <h3 className="text-xl font-bold text-gray-900">{card.title}</h3>
                  </div>
                  <p className="text-gray-600 leading-relaxed">
                    {card.description}
                  </p>
                  {card.details && (
                    <div className="mt-4 p-3 bg-gray-50 rounded text-sm text-gray-500">
                      {card.details}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Empty State for sections without cards */}
          {cards.length === 0 && (
            <div className="max-w-4xl mx-auto text-center">
              <div className="bg-white/10 rounded-lg p-8">
                <p className="text-gray-300 text-lg">
                  Content for {title} will appear here. This section will include detailed information about this aspect of the GenAI strategy.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}