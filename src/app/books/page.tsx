import React from 'react'
import Image from 'next/image'

export default function Books() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="text-4xl font-bold mb-8">Books & Publications</h1>
      
      <div className="mb-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-start">
          <div>
            <div className="relative w-full h-80 shadow-lg">
              <Image 
                src="/images/data-for-the-people-cover.jpg" 
                alt="Data for the People book cover" 
                fill
                style={{ 
                  objectFit: 'contain',
                  objectPosition: 'center'
                }}
                priority
              />
            </div>
          </div>
          <div className="md:col-span-2">
            <h2 className="text-3xl font-bold mb-4">Data for the People</h2>
            <h3 className="text-xl text-gray-600 mb-6">How to Make Our Post-Privacy Economy Work for You</h3>
            
            <p className="mb-4">
              Every time we Google something, Facebook someone, Uber somewhere, or even just turn on a light, we create data that businesses collect and use to make decisions about us. In many ways this has improved our lives, yet, we as individuals do not benefit from this wealth of data as much as we could. Moreover, whether it is a bank evaluating our credit worthiness, an insurance company determining our risk factor, or a potential employer deciding whether we get a job, it is likely that this data will be used to make decisions about us without our being able to challenge the underlying assumptions or offer a different perspective.
            </p>
            
            <p className="mb-6">
              In Data for the People, Andreas Weigend draws on his years as a consultant for commerce, education, healthcare, travel and finance companies to outline how Big Data can work better for all of us. As the former chief scientist at Amazon, he shows how companies use our personal information to make decisions about us, whether it's what products to recommend or whether to approve our loan application. He reveals how these decisions can be made more accurately without invading our privacy, and how this can be done in a transparent way, with the most benefits for consumers and businesses alike.
            </p>
            
            <div className="flex space-x-4">
              <a 
                href="https://www.amazon.com/Data-People-Post-Privacy-Economy-Works/dp/0465044697" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition"
              >
                Buy on Amazon
              </a>
              <a 
                href="#" 
                className="border border-blue-600 text-blue-600 px-6 py-2 rounded-md hover:bg-blue-50 transition"
              >
                Read an Excerpt
              </a>
            </div>
          </div>
        </div>
      </div>
      
      <section className="mb-16">
        <h2 className="text-2xl font-bold mb-6">Academic Publications</h2>
        <div className="space-y-6">
          <div className="p-6 bg-gray-50 rounded-lg">
            <h3 className="font-semibold mb-2">The Social Data Revolution</h3>
            <p className="text-gray-600 mb-2">Harvard Business Review</p>
            <p className="mb-4">
              An exploration of how social data is transforming business and society.
            </p>
            <a href="#" className="text-blue-600 hover:text-blue-800">Read the paper →</a>
          </div>
          
          <div className="p-6 bg-gray-50 rounded-lg">
            <h3 className="font-semibold mb-2">Time Series Prediction with Neural Networks</h3>
            <p className="text-gray-600 mb-2">Journal of Computational Physics</p>
            <p className="mb-4">
              A technical paper on using neural networks for time series prediction.
            </p>
            <a href="#" className="text-blue-600 hover:text-blue-800">Read the paper →</a>
          </div>
          
          <div className="p-6 bg-gray-50 rounded-lg">
            <h3 className="font-semibold mb-2">Consumer Behavior in the Age of Social Data</h3>
            <p className="text-gray-600 mb-2">Journal of Consumer Research</p>
            <p className="mb-4">
              Analysis of how social data is changing consumer behavior and decision-making.
            </p>
            <a href="#" className="text-blue-600 hover:text-blue-800">Read the paper →</a>
          </div>
        </div>
      </section>
    </div>
  )
} 