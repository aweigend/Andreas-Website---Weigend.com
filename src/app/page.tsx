import React from 'react'
import Image from 'next/image'
import Link from 'next/link'

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero section */}
      <section className="relative h-screen flex items-center bg-gradient-to-br from-book-500 via-book-600 to-book-700">
        <div className="absolute inset-0 bg-[url('/images/pattern.svg')] opacity-20"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="text-accent-900">
              <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
                Andreas Weigend
              </h1>
              <h2 className="text-2xl md:text-3xl font-light mb-8 text-accent-800">
                Data Scientist, Author, Advisor
              </h2>
              <p className="text-xl mb-10 text-accent-700 max-w-lg">
                Former Chief Scientist at Amazon, author of "Data for the People", and advisor to innovative companies on AI and data strategy.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/about" className="bg-accent-900 text-white px-8 py-3 rounded-full font-medium hover:bg-accent-800 transition shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                  Learn More
                </Link>
                <Link href="/contact" className="bg-transparent border-2 border-accent-900 text-accent-900 px-8 py-3 rounded-full font-medium hover:bg-accent-900 hover:text-white transition">
                  Get in Touch
                </Link>
              </div>
            </div>
            <div className="flex justify-center">
              <div className="relative w-72 h-72 md:w-96 md:h-96 rounded-full overflow-hidden border-4 border-white/80 shadow-2xl">
                <Image 
                  src="/images/profile.jpg"
                  alt="Andreas Weigend" 
                  fill
                  style={{ 
                    objectFit: 'cover',
                    objectPosition: 'center 30%'
                  }}
                  priority
                  className="transition-transform duration-700 hover:scale-110"
                />
              </div>
            </div>
          </div>
        </div>
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      {/* Featured section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Featured Work</h2>
            <div className="w-20 h-1 bg-book-600 mx-auto rounded-full"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {/* Book */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden transform transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
              <div className="h-40 bg-gradient-to-r from-book-500 to-book-600 flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <div className="p-8">
                <h3 className="text-xl font-bold mb-3 text-gray-900">Data for the People</h3>
                <p className="text-gray-600 mb-6">
                  How to make our post-privacy economy work for you
                </p>
                <Link href="/books" className="text-book-600 hover:text-book-800 font-medium flex items-center">
                  Learn more
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-1" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </Link>
              </div>
            </div>
            
            {/* Speaking */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden transform transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
              <div className="h-40 bg-gradient-to-r from-accent-500 to-accent-600 flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                </svg>
              </div>
              <div className="p-8">
                <h3 className="text-xl font-bold mb-3 text-gray-900">Speaking</h3>
                <p className="text-gray-600 mb-6">
                  Keynotes and workshops on AI and data strategy and digital transformation
                </p>
                <Link href="/speaking" className="text-accent-600 hover:text-accent-800 font-medium flex items-center">
                  View engagements
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-1" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </Link>
              </div>
            </div>
            
            {/* Advisory */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden transform transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
              <div className="h-40 bg-gradient-to-r from-book-400 to-accent-500 flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <div className="p-8">
                <h3 className="text-xl font-bold mb-3 text-gray-900">Advisory</h3>
                <p className="text-gray-600 mb-6">
                  Strategic guidance for companies on leveraging data
                </p>
                <Link href="/about#advisory" className="text-book-600 hover:text-book-800 font-medium flex items-center">
                  Learn more
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-1" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">What People Say</h2>
            <div className="w-20 h-1 bg-book-600 mx-auto rounded-full"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="bg-gray-50 p-8 rounded-xl shadow-md relative">
              <div className="absolute -top-5 -left-5 w-10 h-10 bg-book-600 rounded-full flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
              </div>
              <p className="italic text-gray-700 mb-6 text-lg">
                "Andreas brings a unique perspective on AI and data strategy that has been invaluable to our organization. His insights have transformed how we approach customer data."
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-book-100 rounded-full flex items-center justify-center text-book-600 font-bold text-xl">
                  C
                </div>
                <div className="ml-4">
                  <p className="font-medium text-gray-900">CEO</p>
                  <p className="text-gray-600">Fortune 500 Company</p>
                </div>
              </div>
            </div>
            
            <div className="bg-gray-50 p-8 rounded-xl shadow-md relative">
              <div className="absolute -top-5 -left-5 w-10 h-10 bg-book-600 rounded-full flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
              </div>
              <p className="italic text-gray-700 mb-6 text-lg">
                "His insights on the future of data and AI have helped shape our product roadmap. Andreas has a remarkable ability to translate complex concepts into actionable strategies."
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-accent-100 rounded-full flex items-center justify-center text-accent-600 font-bold text-xl">
                  T
                </div>
                <div className="ml-4">
                  <p className="font-medium text-gray-900">CTO</p>
                  <p className="text-gray-600">Tech Startup</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
} 