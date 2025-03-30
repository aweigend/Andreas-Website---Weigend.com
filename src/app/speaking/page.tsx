import React from 'react'

export default function Speaking() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="text-4xl font-bold mb-8">Speaking</h1>
      
      <div className="mb-12">
        <p className="text-lg mb-6">
          Andreas Weigend is a sought-after keynote speaker who has presented at major conferences and corporate events worldwide. His talks focus on the future of data, AI, and digital transformation.
        </p>
      </div>
      
      <section className="mb-16">
        <h2 className="text-2xl font-bold mb-6">Speaking Topics</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-gray-50 p-6 rounded-lg">
            <h3 className="text-xl font-semibold mb-3">Data Strategy for the Digital Age</h3>
            <p>
              How organizations can leverage data to create value, drive innovation, and build competitive advantage in the digital economy.
            </p>
          </div>
          
          <div className="bg-gray-50 p-6 rounded-lg">
            <h3 className="text-xl font-semibold mb-3">The Future of AI and Machine Learning</h3>
            <p>
              Exploring the latest developments in artificial intelligence and how they will transform industries and society.
            </p>
          </div>
          
          <div className="bg-gray-50 p-6 rounded-lg">
            <h3 className="text-xl font-semibold mb-3">Data for the People</h3>
            <p>
              Based on his book, this talk explores how to create a more equitable data economy that benefits both businesses and individuals.
            </p>
          </div>
          
          <div className="bg-gray-50 p-6 rounded-lg">
            <h3 className="text-xl font-semibold mb-3">Digital Transformation</h3>
            <p>
              Strategies for organizations to successfully navigate digital transformation and thrive in the data-driven economy.
            </p>
          </div>
        </div>
      </section>
      
      <section className="mb-16">
        <h2 className="text-2xl font-bold mb-6">Upcoming Events</h2>
        <div className="space-y-6">
          <div className="border-l-4 border-blue-600 pl-4 py-2">
            <h3 className="font-semibold">World Economic Forum</h3>
            <p className="text-gray-600">Davos, Switzerland - January 2024</p>
          </div>
          
          <div className="border-l-4 border-blue-600 pl-4 py-2">
            <h3 className="font-semibold">AI Summit</h3>
            <p className="text-gray-600">San Francisco, CA - March 2024</p>
          </div>
          
          <div className="border-l-4 border-blue-600 pl-4 py-2">
            <h3 className="font-semibold">Data Strategy Conference</h3>
            <p className="text-gray-600">London, UK - May 2024</p>
          </div>
        </div>
      </section>
      
      <section className="mb-16">
        <h2 className="text-2xl font-bold mb-6">Past Speaking Engagements</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white shadow-md rounded-lg overflow-hidden p-4">
            <h3 className="font-semibold">TED Conference</h3>
            <p className="text-gray-600">Vancouver, Canada</p>
          </div>
          
          <div className="bg-white shadow-md rounded-lg overflow-hidden p-4">
            <h3 className="font-semibold">Web Summit</h3>
            <p className="text-gray-600">Lisbon, Portugal</p>
          </div>
          
          <div className="bg-white shadow-md rounded-lg overflow-hidden p-4">
            <h3 className="font-semibold">DLD Conference</h3>
            <p className="text-gray-600">Munich, Germany</p>
          </div>
        </div>
      </section>
      
      <section>
        <h2 className="text-2xl font-bold mb-6">Book Andreas for Your Event</h2>
        <div className="bg-gray-50 p-8 rounded-lg">
          <p className="mb-6">
            Interested in having Andreas speak at your conference, corporate event, or workshop? Please get in touch with details about your event.
          </p>
          <a 
            href="/contact" 
            className="inline-block bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 transition"
          >
            Contact for Speaking Inquiries
          </a>
        </div>
      </section>
    </div>
  )
}