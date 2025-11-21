export default function Testimonial(){
  return (
    <section className="py-20 bg-linear-to-br from-purple-600 via-pink-600 to-orange-600 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-full h-full" style={{ 
          backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
        }}></div>
      </div>
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center text-white">
        <div className="mb-8">
          <div className="flex justify-center -space-x-2 mb-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="w-12 h-12 rounded-full bg-white border-4 border-pink-600"></div>
            ))}
          </div>
        </div>
        <p className="text-2xl md:text-3xl font-medium mb-8 leading-relaxed">
          "ARCHI+ transformed our vision into reality. Their innovative approach and attention to detail resulted in a space that exceeds our expectations."
        </p>
        <div>
          <p className="font-bold text-xl">Sarah Johnson</p>
          <p className="text-white/80">CEO, Tech Innovations</p>
        </div>
      </div>
    </section>

  )
}