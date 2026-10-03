import React from 'react'
import Image from 'next/image'

export default function About() {
  return (
    <div className="pt-20">
      {/* Hero section */}
      <section className="bg-gradient-to-r from-book-600 to-book-700 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-white mb-6">About Andreas Weigend</h1>
          <div className="h-1 w-20 bg-white rounded-full mb-8"></div>
        </div>
      </section>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          <div className="md:col-span-2">
            <p className="text-lg mb-6 text-gray-700 leading-relaxed">
              Andreas Weigend is an expert in the future of big data, social-mobile technologies, and consumer behavior. He teaches at Stanford University and UC Berkeley, and directs the Social Data Lab.
            </p>
            <p className="text-lg mb-6 text-gray-700 leading-relaxed">
              As the former Chief Scientist at Amazon, he helped create the company's AI and data strategy. He is the author of "Data for the People: How to Make Our Post-Privacy Economy Work for You" (Basic Books, 2017).
            </p>
            <p className="text-lg mb-6 text-gray-700 leading-relaxed">
              Andreas advises innovative startups and major companies including Alibaba, BMW, GE, Hyatt, Lufthansa, MasterCard, Tencent, and the World Economic Forum.
            </p>
            <p className="text-lg mb-6 text-gray-700 leading-relaxed">
              He is a Limited Partner in Founders Fund, the venture capital firm known for early, major positions in companies including Facebook, Airbnb, Palantir, and SpaceX.
            </p>
          </div>
          <div>
            <div className="relative w-full h-96 rounded-xl overflow-hidden shadow-xl">
              <Image 
                src="/images/andreas-portrait.jpg" 
                alt="Andreas Weigend" 
                fill
                style={{ 
                  objectFit: 'cover',
                  objectPosition: 'center 10%'
                }}
                className="transition-transform duration-700 hover:scale-105"
              />
            </div>
          </div>
        </div>
        
        <section id="education" className="mb-16 bg-gray-50 p-8 rounded-xl">
          <h2 className="text-2xl font-bold mb-8 flex items-center text-gray-900">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 mr-3 text-book-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path d="M12 14l9-5-9-5-9 5 9 5z" />
              <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" />
            </svg>
            Education
          </h2>
          <div className="space-y-6">
            <div className="flex items-start bg-white p-6 rounded-lg shadow-sm">
              <div className="flex-shrink-0 h-12 w-12 flex items-center justify-center rounded-full bg-book-100 text-book-600 mr-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900">Ph.D. in Physics</h3>
                <p className="text-gray-600">Stanford University</p>
              </div>
            </div>
            <div className="flex items-start bg-white p-6 rounded-lg shadow-sm">
              <div className="flex-shrink-0 h-12 w-12 flex items-center justify-center rounded-full bg-book-100 text-book-600 mr-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900">Undergraduate Studies in Physics and Philosophy</h3>
                <p className="text-gray-600">University of Cambridge</p>
              </div>
            </div>
          </div>
        </section>
        
        <section id="experience" className="mb-16">
          <h2 className="text-2xl font-bold mb-8 flex items-center text-gray-900">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 mr-3 text-book-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            Professional Experience
          </h2>
          <div className="space-y-8">
            <div className="bg-white p-8 rounded-xl shadow-md border-l-4 border-book-600">
              <h3 className="text-xl font-semibold mb-2 text-gray-900">Chief Scientist</h3>
              <p className="text-gray-600 mb-4 flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                Amazon.com
              </p>
              <p className="text-gray-700">
                Led Amazon's AI and data strategy. Responsible for building the data infrastructure and algorithms that power Amazon's recommendations.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-md border-l-4 border-book-600">
              <h3 className="text-xl font-semibold mb-2 text-gray-900">Founder and Director</h3>
              <p className="text-gray-600 mb-4 flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                Social Data Lab
              </p>
              <p className="text-gray-700">
                Founded the Social Data Lab to help organizations understand and leverage the social data revolution.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-md border-l-4 border-book-600">
              <h3 className="text-xl font-semibold mb-2 text-gray-900">Teaching</h3>
              <p className="text-gray-600 mb-4 flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                Stanford University, UC Berkeley
              </p>
              <p className="text-gray-700">
                Teaches courses on big data, social media, and consumer behavior at leading universities.
              </p>
            </div>
          </div>
        </section>
        
        <section id="advisory" className="mb-16">
          <h2 className="text-2xl font-bold mb-8 flex items-center text-gray-900">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 mr-3 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
            Advisory Work
          </h2>
          <p className="text-lg mb-8 text-gray-700">
            Andreas advises companies on how to transform data into better decisions, products, and user experiences. His clients include:
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-8">
            {['Alibaba', 'BMW', 'GE', 'Hyatt', 'Lufthansa', 'MasterCard', 'Tencent', 'World Economic Forum'].map((company) => (
              <div key={company} className="bg-white p-6 rounded-xl shadow-md text-center transform transition-all duration-300 hover:-translate-y-1 hover:shadow-lg border border-gray-100">
                <p className="font-medium text-gray-800">{company}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}