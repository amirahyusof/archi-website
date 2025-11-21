import { Building2, Compass, Layers, Ruler } from 'lucide-react';


export default function Services(){
   const services = [
    {
      icon: <Building2 className="w-8 h-8" />,
      title: "Architectural Design",
      description: "Innovative and functional designs that blend aesthetics with practicality for residential and commercial spaces.",
      color: "from-purple-400 to-pink-400"
    },
    {
      icon: <Compass className="w-8 h-8" />,
      title: "Urban Planning",
      description: "Comprehensive urban development strategies that create sustainable and livable communities.",
      color: "from-blue-400 to-cyan-400"
    },
    {
      icon: <Layers className="w-8 h-8" />,
      title: "Interior Design",
      description: "Stunning interior spaces that reflect your style and maximize functionality in every detail.",
      color: "from-green-400 to-emerald-400"
    },
    {
      icon: <Ruler className="w-8 h-8" />,
      title: "3D Visualization",
      description: "Photorealistic renders and virtual tours that bring your vision to life before construction begins.",
      color: "from-orange-400 to-red-400"
    }
  ];

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 animate-on-scroll">
          <h2 className="text-5xl md:text-6xl font-bold mb-4">
            <span className="bg-linear-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
              Our Services
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive architectural solutions tailored to bring your vision to life with precision and creativity.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2 animate-on-scroll"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={`w-16 h-16 bg-linear-to-br ${service.color} rounded-2xl flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform`}>
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">{service.title}</h3>
              <p className="text-gray-600 leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}