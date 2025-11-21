import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';


export default function FAQ(){
  const [activeAccordion, setActiveAccordion] = useState(null);

  const faqs = [
  {
    question: "What is your design process?",
    answer: "Our design process starts with understanding your vision and requirements. We then create initial concepts, refine them based on your feedback, and develop detailed plans with 3D visualizations before moving to construction documentation."
  },
  {
    question: "How long does a typical project take?",
    answer: "Project timelines vary based on scope and complexity. A residential design typically takes 3-6 months from concept to final plans, while larger commercial projects may take 6-12 months or more."
  },
  {
    question: "Do you handle construction management?",
    answer: "Yes! We offer full construction management services to ensure your project is built exactly as designed, on time and within budget. We coordinate with contractors and oversee every detail."
  },
  {
    question: "What areas do you serve?",
    answer: "We work on projects globally, with main offices in major cities across North America. For international projects, we collaborate with local partners to ensure seamless execution."
  }
];

  return(
    <section id="faq" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16 animate-on-scroll">
          <h2 className="text-5xl md:text-6xl font-bold mb-4">
            <span className="bg-linear-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
              Common Questions
            </span>
          </h2>
          <p className="text-xl text-gray-600">
            Everything you need to know about our process and services.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border-2 border-gray-200 rounded-2xl overflow-hidden hover:border-purple-300 transition-colors animate-on-scroll"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <button
                className="w-full px-6 py-5 flex justify-between items-center bg-white hover:bg-gray-50 transition-colors text-left"
                onClick={() => setActiveAccordion(activeAccordion === index ? null : index)}
              >
                <span className="text-lg font-semibold text-gray-800">{faq.question}</span>
                <div className={`shrink-0 w-8 h-8 rounded-full bg-linear-to-r from-purple-500 to-pink-500 flex items-center justify-center ml-4`}>
                  <ChevronDown
                    className={`w-5 h-5 text-white transition-transform ${
                      activeAccordion === index ? 'transform rotate-180' : ''
                    }`}
                  />
                </div>
              </button>
              {activeAccordion === index && (
                <div className="px-6 py-5 bg-gray-50 border-t-2 border-gray-200 animate-slide-down">
                  <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}