import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';

export default function Portfolio(){
  const [activeProject, setActiveProject] = useState(0);

  const projects = [
    {
      title: "Modern Residential Tower",
      location: "Downtown Miami",
      color: "from-purple-500 to-pink-500",
      bgColor: "bg-purple-500"
    },
    {
      title: "Cultural Art Center",
      location: "Los Angeles, CA",
      color: "from-blue-500 to-cyan-500",
      bgColor: "bg-blue-500"
    },
    {
      title: "Sustainable Office Complex",
      location: "Seattle, WA",
      color: "from-green-500 to-emerald-500",
      bgColor: "bg-green-500"
    },
    {
      title: "Luxury Resort Villa",
      location: "Maldives",
      color: "from-orange-500 to-red-500",
      bgColor: "bg-orange-500"
    }
  ];
  
  return(
    <section id="portfolio" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 animate-on-scroll">
          <h2 className="text-5xl md:text-6xl font-bold mb-4">
            <span className="bg-linear-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Featured Projects
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explore our portfolio of transformative designs that push the boundaries of modern architecture.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group relative h-96 rounded-3xl overflow-hidden cursor-pointer animate-on-scroll"
              style={{ animationDelay: `${index * 0.1}s` }}
              onClick={() => setActiveProject(index)}
            >
              <div className={`absolute inset-0 bg-lineart-to-br ${project.color} transition-transform group-hover:scale-110`}></div>
              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition-colors"></div>
              <div className="absolute inset-0 p-8 flex flex-col justify-end text-white">
                <h3 className="text-3xl font-bold mb-2 transform group-hover:-translate-y-2.5 transition-transform">
                  {project.title}
                </h3>
                <p className="text-lg opacity-90 transform group-hover:-translate-y-2.5 transition-transform">
                  {project.location}
                </p>
                <div className="mt-4 flex items-center gap-2 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all">
                  <span className="text-sm font-semibold">View Project</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
              {activeProject === index && (
                <div className="absolute top-4 right-4 w-3 h-3 bg-white rounded-full animate-pulse"></div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}