import React from 'react'
import Image from 'next/image'
import Link from 'next/link'

export default function Home() {
  return (
    <div>
      {/* Hero section */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Andreas Weigend
              </h1>
              <h2 className="text-2xl md:text-3xl font-light mb-6">
                Data Scientist, Author, Advisor
              </h2>
              <p className="text-xl mb-8">
                Former Chief Scientist at Amazon, author of "Data for the People", and advisor to innovative companies on data strategy.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/about" className="bg-white text-blue-600 px-6 py-3 rounded-md font-medium hover:bg-gray-100 transition">
                  Learn More
                </Link>
                <Link href="/contact" className="bg-transparent border border-white text-white px-6 py-3 rounded-md font-medium hover:bg-white hover:text-blue-600 transition">
                  Get in Touch
                </Link>
              </div>
            </div>
            <div className="flex justify-center">
              {/* Replace with actual image of Andreas Weigend */}
              <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-white shadow-xl">
                <Image 
                  src="/images/profile.jpg"
                  alt="Andreas Weigend" 
                  fill
                  style={{ 
                    objectFit: 'cover',
                    objectPosition: 'center 30%'
                  }}
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Featured Work</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Book */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">Data for the People</h3>
                <p className="text-gray-600 mb-4">
                  How to make our post-privacy economy work for you
                </p>
                <Link href="/books" className="text-blue-600 hover:text-blue-800 font-medium">
                  Learn more →
                </Link>
              </div>
            </div>
            
            {/* Speaking */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">Speaking</h3>
                <p className="text-gray-600 mb-4">
                  Keynotes and workshops on data strategy and digital transformation
                </p>
                <Link href="/speaking" className="text-blue-600 hover:text-blue-800 font-medium">
                  View engagements →
                </Link>
              </div>
            </div>
            
            {/* Advisory */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">Advisory</h3>
                <p className="text-gray-600 mb-4">
                  Strategic guidance for companies on leveraging data
                </p>
                <Link href="/about#advisory" className="text-blue-600 hover:text-blue-800 font-medium">
                  Learn more →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">What People Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gray-50 p-6 rounded-lg">
              <p className="italic text-gray-600 mb-4">
                "Andreas brings a unique perspective on data strategy that has been invaluable to our organization."
              </p>
              <p className="font-medium">- CEO, Fortune 500 Company</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg">
              <p className="italic text-gray-600 mb-4">
                "His insights on the future of data and AI have helped shape our product roadmap."
              </p>
              <p className="font-medium">- CTO, Tech Startup</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
} 