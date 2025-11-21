import { ChevronDown, ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center gradient-mesh overflow-hidden pt-20">
      {/* Floating shapes */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-purple-500 rounded-full opacity-20 animate-float"></div>
      <div className="absolute top-40 right-20 w-32 h-32 bg-pink-500 rounded-lg opacity-20 animate-float" style={{ animationDelay: '1s' }}></div>
      <div className="absolute bottom-20 left-1/4 w-24 h-24 bg-blue-500 rounded-full opacity-20 animate-float" style={{ animationDelay: '2s' }}></div>
      <div className="absolute top-1/3 right-10 w-16 h-16 bg-orange-500 opacity-20 animate-rotate"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-12 animate-slide-in">
          <div className="inline-block mb-6">
            <span className="bg-linear-to-r from-purple-600 via-pink-600 to-orange-600 text-white px-6 py-2 rounded-full text-sm font-semibold">
              Award-Winning Architecture
            </span>
          </div>
          <h1 className="text-6xl md:text-8xl font-bold mb-6">
            <span className="bg-linear-to-r from-purple-600 via-pink-600 to-orange-600 bg-clip-text text-transparent">
              Design Beyond
            </span>
            <br />
            <span className="text-gray-800">Imagination</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto mb-8">
            Transforming spaces into architectural masterpieces that inspire, innovate, and endure for generations.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button className="bg-linear-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-full font-semibold hover:shadow-xl transition-all transform hover:scale-105 flex items-center gap-2">
              View Portfolio <ArrowRight className="w-5 h-5" />
            </button>
            <button className="glass-effect text-gray-800 px-8 py-4 rounded-full font-semibold hover:shadow-xl transition-all">
              Book a Call
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-6 mt-16">
          {[
            { number: "500+", label: "Projects Completed", color: "from-purple-500 to-pink-500" },
            { number: "50+", label: "Design Awards", color: "from-blue-500 to-cyan-500" },
            { number: "25+", label: "Countries", color: "from-green-500 to-emerald-500" },
            { number: "98%", label: "Client Satisfaction", color: "from-orange-500 to-red-500" }
          ].map((stat, index) => (
            <div
              key={index}
              className="glass-effect rounded-2xl p-6 text-center animate-on-scroll transform hover:scale-105 transition-all"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={`text-4xl font-bold bg-linear-to-r ${stat.color} bg-clip-text text-transparent mb-2`}>
                {stat.number}
              </div>
              <div className="text-gray-600 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ChevronDown className="w-8 h-8 text-purple-600" />
      </div>
    </section>
  )
}