import React from 'react'
import Link from 'next/link'

export default function Speaking() {
  return (
    <div className="pt-20">
      {/* Hero section */}
      <section className="bg-gradient-to-r from-book-600 to-book-700 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-white mb-6">Speaking</h1>
          <div className="h-1 w-20 bg-white rounded-full mb-8"></div>
          <p className="text-xl text-white/90 max-w-3xl">
            Andreas Weigend is a sought-after keynote speaker who has presented at major conferences and corporate events worldwide. His talks focus on the future of data, AI, and digital transformation.
          </p>
        </div>
      </section>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <section className="mb-20">
          <h2 className="text-2xl font-bold mb-10 flex items-center text-gray-900">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 mr-3 text-book-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
            Watch Andreas Speak
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <div className="relative w-full rounded-xl overflow-hidden shadow-xl" style={{ paddingTop: '56.25%' }}>
                <iframe
                  className="absolute top-0 left-0 w-full h-full"
                  src="https://www.youtube.com/embed/Ac3qnMosc8c"
                  title="Sibos 2019: Data for the People and People for the Data (Innotribe)"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              <p className="text-gray-600 mt-4">
                Sibos 2019: &ldquo;Data for the People and People for the Data&rdquo; (Innotribe)
              </p>
            </div>
            <div>
              <div className="relative w-full rounded-xl overflow-hidden shadow-xl" style={{ paddingTop: '56.25%' }}>
                <iframe
                  className="absolute top-0 left-0 w-full h-full"
                  src="https://www.youtube.com/embed/mupTR-lnQfU"
                  title="Data for the People | Andreas Weigend | Talks at Google"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              <p className="text-gray-600 mt-4">
                &ldquo;Data for the People&rdquo; — Talks at Google
              </p>
            </div>
          </div>
        </section>

        <section className="mb-20">
          <h2 className="text-2xl font-bold mb-10 flex items-center text-gray-900">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 mr-3 text-book-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
            </svg>
            Speaking Topics
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-md border-t-4 border-book-600 transform transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
              <h3 className="text-xl font-semibold mb-4 text-gray-900">Data Strategy for the Digital Age</h3>
              <p className="text-gray-700 mb-6">
                How organizations can leverage data to create value, drive innovation, and build competitive advantage in the digital economy.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="bg-book-100 text-book-800 text-sm px-3 py-1 rounded-full">Business</span>
                <span className="bg-book-100 text-book-800 text-sm px-3 py-1 rounded-full">Strategy</span>
                <span className="bg-book-100 text-book-800 text-sm px-3 py-1 rounded-full">Innovation</span>
              </div>
            </div>
            
            <div className="bg-white p-8 rounded-xl shadow-md border-t-4 border-book-600 transform transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
              <h3 className="text-xl font-semibold mb-4 text-gray-900">The Future of AI and Machine Learning</h3>
              <p className="text-gray-700 mb-6">
                Exploring the latest developments in artificial intelligence and how they will transform industries and society.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="bg-book-100 text-book-800 text-sm px-3 py-1 rounded-full">Technology</span>
                <span className="bg-book-100 text-book-800 text-sm px-3 py-1 rounded-full">AI</span>
                <span className="bg-book-100 text-book-800 text-sm px-3 py-1 rounded-full">Future Trends</span>
              </div>
            </div>
            
            <div className="bg-white p-8 rounded-xl shadow-md border-t-4 border-book-600 transform transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
              <h3 className="text-xl font-semibold mb-4 text-gray-900">Data for the People</h3>
              <p className="text-gray-700 mb-6">
                Based on his book, this talk explores how to create a more equitable data economy that benefits both businesses and individuals.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="bg-book-100 text-book-800 text-sm px-3 py-1 rounded-full">Privacy</span>
                <span className="bg-book-100 text-book-800 text-sm px-3 py-1 rounded-full">Ethics</span>
                <span className="bg-book-100 text-book-800 text-sm px-3 py-1 rounded-full">Consumer Rights</span>
              </div>
            </div>
            
            <div className="bg-white p-8 rounded-xl shadow-md border-t-4 border-book-600 transform transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
              <h3 className="text-xl font-semibold mb-4 text-gray-900">Digital Transformation</h3>
              <p className="text-gray-700 mb-6">
                Strategies for organizations to successfully navigate digital transformation and thrive in the data-driven economy.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="bg-book-100 text-book-800 text-sm px-3 py-1 rounded-full">Transformation</span>
                <span className="bg-book-100 text-book-800 text-sm px-3 py-1 rounded-full">Leadership</span>
                <span className="bg-book-100 text-book-800 text-sm px-3 py-1 rounded-full">Change</span>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-20">
          <h2 className="text-2xl font-bold mb-10 flex items-center text-gray-900">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 mr-3 text-book-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            Upcoming Events
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-md overflow-hidden relative">
              <div className="absolute top-0 right-0 w-24 h-24">
                <div className="absolute transform rotate-45 bg-book-600 text-white text-center font-semibold py-1 right-[-35px] top-[32px] w-[170px]">
                  Jan 2024
                </div>
              </div>
              <div className="mb-6">
                <h3 className="text-xl font-semibold mb-2 text-gray-900">World Economic Forum</h3>
                <p className="text-gray-600 flex items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-book-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  Davos, Switzerland
                </p>
              </div>
              <a href="#" className="text-book-600 hover:text-book-800 font-medium flex items-center">
                Event Details
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-1" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </a>
            </div>
            
            <div className="bg-white p-8 rounded-xl shadow-md overflow-hidden relative">
              <div className="absolute top-0 right-0 w-24 h-24">
                <div className="absolute transform rotate-45 bg-book-600 text-white text-center font-semibold py-1 right-[-35px] top-[32px] w-[170px]">
                  Mar 2024
                </div>
              </div>
              <div className="mb-6">
                <h3 className="text-xl font-semibold mb-2 text-gray-900">AI Summit</h3>
                <p className="text-gray-600 flex items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-book-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  San Francisco, CA
                </p>
              </div>
              <a href="#" className="text-book-600 hover:text-book-800 font-medium flex items-center">
                Event Details
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-1" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </a>
            </div>
            
            <div className="bg-white p-8 rounded-xl shadow-md overflow-hidden relative">
              <div className="absolute top-0 right-0 w-24 h-24">
                <div className="absolute transform rotate-45 bg-book-600 text-white text-center font-semibold py-1 right-[-35px] top-[32px] w-[170px]">
                  May 2024
                </div>
              </div>
              <div className="mb-6">
                <h3 className="text-xl font-semibold mb-2 text-gray-900">Data Strategy Conference</h3>
                <p className="text-gray-600 flex items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-book-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  London, UK
                </p>
              </div>
              <a href="#" className="text-book-600 hover:text-book-800 font-medium flex items-center">
                Event Details
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-1" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </a>
            </div>
          </div>
        </section>
        
        <section className="mb-20">
          <h2 className="text-2xl font-bold mb-10 flex items-center text-gray-900">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 mr-3 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Past Speaking Engagements
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white shadow-md rounded-xl overflow-hidden transform transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
              <div className="p-6">
                <div className="flex items-center mb-4">
                  <div className="h-10 w-10 rounded-full bg-purple-100 flex items-center justify-center mr-3">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <h3 className="font-semibold text-lg text-gray-900">TED Conference</h3>
                </div>
                <p className="text-gray-600 flex items-center mb-2">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  Vancouver, Canada
                </p>
                <p className="text-gray-600 flex items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  June 2023
                </p>
              </div>
            </div>
            
            <div className="bg-white shadow-md rounded-xl overflow-hidden transform transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
              <div className="p-6">
                <div className="flex items-center mb-4">
                  <div className="h-10 w-10 rounded-full bg-purple-100 flex items-center justify-center mr-3">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <h3 className="font-semibold text-lg text-gray-900">Web Summit</h3>
                </div>
                <p className="text-gray-600 flex items-center mb-2">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  Lisbon, Portugal
                </p>
                <p className="text-gray-600 flex items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  November 2022
                </p>
              </div>
            </div>
            
            <div className="bg-white shadow-md rounded-xl overflow-hidden transform transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
              <div className="p-6">
                <div className="flex items-center mb-4">
                  <div className="h-10 w-10 rounded-full bg-purple-100 flex items-center justify-center mr-3">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <h3 className="font-semibold text-lg text-gray-900">DLD Conference</h3>
                </div>
                <p className="text-gray-600 flex items-center mb-2">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  Munich, Germany
                </p>
                <p className="text-gray-600 flex items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  January 2023
                </p>
              </div>
            </div>
          </div>
        </section>
        
        <section>
          <h2 className="text-2xl font-bold mb-10 flex items-center text-gray-900">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 mr-3 text-book-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            Book Andreas for Your Event
          </h2>
          <div className="bg-gradient-to-r from-book-50 to-book-50 p-10 rounded-2xl shadow-sm border border-book-100">
            <div className="max-w-3xl mx-auto">
              <p className="text-lg mb-8 text-gray-700">
                Interested in having Andreas speak at your conference, corporate event, or workshop? Please get in touch with details about your event.
              </p>
              <Link 
                href="/contact" 
                className="inline-block bg-gradient-to-r from-book-600 to-book-600 text-white px-8 py-4 rounded-full hover:from-book-700 hover:to-book-700 transition shadow-md hover:shadow-lg transform hover:-translate-y-1 font-medium"
              >
                Contact for Speaking Inquiries
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}