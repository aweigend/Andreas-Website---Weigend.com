import React from 'react'
import Image from 'next/image'

export default function Books() {
  return (
    <div className="pt-20">
      {/* Hero section */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-700 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-white mb-6">Books & Publications</h1>
          <div className="h-1 w-20 bg-white rounded-full mb-8"></div>
        </div>
      </section>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-24">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-start">
            <div>
              <div className="relative w-full h-96 shadow-xl rounded-xl overflow-hidden transform transition-all duration-300 hover:shadow-2xl hover:-translate-y-2">
                <Image 
                  src="/images/data-for-the-people-cover.jpg" 
                  alt="Data for the People book cover" 
                  fill
                  style={{ 
                    objectFit: 'contain',
                    objectPosition: 'center'
                  }}
                  priority
                  className="transition-transform duration-700 hover:scale-105"
                />
              </div>
              <div className="flex justify-center space-x-4 mt-8">
                <a 
                  href="https://www.amazon.com/Data-People-Post-Privacy-Economy-Works/dp/0465044697" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-blue-600 text-white px-6 py-3 rounded-full hover:bg-blue-700 transition shadow-md hover:shadow-lg transform hover:-translate-y-1 flex items-center"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                  </svg>
                  Buy on Amazon
                </a>
              </div>
            </div>
            <div className="md:col-span-2">
              <h2 className="text-3xl font-bold mb-4 text-gray-900">Data for the People</h2>
              <h3 className="text-xl text-gray-600 mb-6">How to Make Our Post-Privacy Economy Work for You</h3>
              
              <div className="prose prose-lg max-w-none text-gray-700">
                <p className="mb-4">
                  Every time we Google something, Facebook someone, Uber somewhere, or even just turn on a light, we create data that businesses collect and use to make decisions about us. In many ways this has improved our lives, yet, we as individuals do not benefit from this wealth of data as much as we could. Moreover, whether it is a bank evaluating our credit worthiness, an insurance company determining our risk factor, or a potential employer deciding whether we get a job, it is likely that this data will be used to make decisions about us without our being able to challenge the underlying assumptions or offer a different perspective.
                </p>
                
                <p className="mb-6">
                  In Data for the People, Andreas Weigend draws on his years as a consultant for commerce, education, healthcare, travel and finance companies to outline how Big Data can work better for all of us. As the former chief scientist at Amazon, he shows how companies use our personal information to make decisions about us, whether it's what products to recommend or whether to approve our loan application. He reveals how these decisions can be made more accurately without invading our privacy, and how this can be done in a transparent way, with the most benefits for consumers and businesses alike.
                </p>
                
                <div className="bg-gray-50 p-6 rounded-xl border-l-4 border-blue-600 mb-8">
                  <h4 className="font-bold text-lg mb-2">Key Insights</h4>
                  <ul className="space-y-2">
                    <li className="flex items-start">
                      <svg className="h-6 w-6 mr-2 text-blue-600 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span>How to reclaim ownership of your data in the digital age</span>
                    </li>
                    <li className="flex items-start">
                      <svg className="h-6 w-6 mr-2 text-blue-600 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span>Strategies for businesses to create value while respecting privacy</span>
                    </li>
                    <li className="flex items-start">
                      <svg className="h-6 w-6 mr-2 text-blue-600 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span>The future of data-driven decision making and its impact on society</span>
                    </li>
                  </ul>
                </div>
                
                <div className="bg-blue-50 p-6 rounded-xl mb-8">
                  <h4 className="font-bold text-lg mb-4 text-blue-800">Praise for Data for the People</h4>
                  <blockquote className="italic border-l-4 border-blue-300 pl-4 py-2 mb-4">
                    "A must-read for anyone concerned about how their data is being used... Weigend offers a practical and engaging framework for a future where individuals have more control over their data."
                    <footer className="text-sm font-medium text-gray-600 mt-2">— Harvard Business Review</footer>
                  </blockquote>
                </div>
                
                <a 
                  href="#" 
                  className="inline-block border border-blue-600 text-blue-600 px-6 py-3 rounded-full hover:bg-blue-50 transition"
                >
                  Read an Excerpt
                </a>
              </div>
            </div>
          </div>
        </div>
        
        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-8 flex items-center text-gray-900">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 mr-3 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
            </svg>
            Academic Publications
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-3 text-gray-900">The Social Data Revolution</h3>
              <p className="text-gray-600 mb-4">Journal of Data Science, 2018</p>
              <p className="text-gray-700 mb-4">
                An exploration of how social data is transforming business, government, and society.
              </p>
              <a href="#" className="text-blue-600 hover:text-blue-800 font-medium flex items-center">
                View Publication
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-1" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </a>
            </div>
            
            <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-3 text-gray-900">Big Data and Consumer Behavior</h3>
              <p className="text-gray-600 mb-4">Harvard Business Review, 2016</p>
              <p className="text-gray-700 mb-4">
                How big data analytics is reshaping our understanding of consumer decision-making.
              </p>
              <a href="#" className="text-blue-600 hover:text-blue-800 font-medium flex items-center">
                View Publication
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-1" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
} 