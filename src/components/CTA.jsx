import { Phone, Mail } from 'lucide-react';

export default function CTA(){
  return(
    <section className="py-20 gradient-mesh relative overflow-hidden">
      <div className="absolute top-10 right-10 w-32 h-32 bg-purple-500 rounded-full opacity-20 animate-float"></div>
      <div className="absolute bottom-10 left-10 w-24 h-24 bg-pink-500 opacity-20 animate-float" style={{ animationDelay: '1s' }}></div>
      
      <div className="relative z-10 max-w-4xl mx-auto px-6">
        <div className="glass-effect rounded-3xl p-12 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-linear-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Ready to Start Your Project?
            </span>
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Let's collaborate to create something extraordinary. Book a free consultation with our team today.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button className="bg-linear-to-r from-purple-600 to-pink-600 text-white px-10 py-4 rounded-full font-bold text-lg hover:shadow-xl transition-all transform hover:scale-105 inline-flex items-center gap-2">
              <Phone className="w-5 h-5" />
              Book a Call
            </button>
            <button className="bg-white text-gray-800 px-10 py-4 rounded-full font-bold text-lg hover:shadow-xl transition-all inline-flex items-center gap-2">
              <Mail className="w-5 h-5" />
              Send Message
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}