import React from 'react'
import Image from 'next/image'

export default function About() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="text-4xl font-bold mb-8">About Andreas Weigend</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
        <div className="md:col-span-2">
          <p className="text-lg mb-4">
            Andreas Weigend is an expert in the future of big data, social-mobile technologies, and consumer behavior. He teaches at Stanford University and UC Berkeley, and directs the Social Data Lab.
          </p>
          <p className="text-lg mb-4">
            As the former Chief Scientist at Amazon, he helped create the company's data strategy and customer-centric culture. He is the author of "Data for the People: How to Make Our Post-Privacy Economy Work for You" (Basic Books, 2017).
          </p>
          <p className="text-lg mb-4">
            Andreas advises innovative startups and major companies including Alibaba, BMW, GE, Hyatt, Lufthansa, MasterCard, Tencent, and the World Economic Forum.
          </p>
        </div>
        <div>
          <div className="relative w-full h-80 rounded-lg overflow-hidden shadow-lg">
            <Image 
              src="/images/andreas-portrait.jpg" 
              alt="Andreas Weigend" 
              fill
              style={{ 
                objectFit: 'cover',
                objectPosition: 'center 10%'
              }}
            />
          </div>
        </div>
      </div>
      
      <section id="education" className="mb-16">
        <h2 className="text-2xl font-bold mb-6">Education</h2>
        <ul className="space-y-4">
          <li className="flex items-start">
            <div className="flex-shrink-0 h-6 w-6 flex items-center justify-center rounded-full bg-blue-100 text-blue-600 mr-4 mt-1">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <div>
              <h3 className="font-semibold">Ph.D. in Physics</h3>
              <p className="text-gray-600">Stanford University</p>
            </div>
          </li>
          <li className="flex items-start">
            <div className="flex-shrink-0 h-6 w-6 flex items-center justify-center rounded-full bg-blue-100 text-blue-600 mr-4 mt-1">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <div>
              <h3 className="font-semibold">Undergraduate Studies in Physics and Philosophy</h3>
              <p className="text-gray-600">University of Cambridge</p>
            </div>
          </li>
        </ul>
      </section>
      
      <section id="experience" className="mb-16">
        <h2 className="text-2xl font-bold mb-6">Professional Experience</h2>
        <div className="space-y-8">
          <div>
            <h3 className="text-xl font-semibold">Chief Scientist</h3>
            <p className="text-gray-600 mb-2">Amazon.com</p>
            <p>
              Led Amazon's data strategy and customer-centric culture development. Responsible for building the data infrastructure and algorithms that power Amazon's recommendations.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-semibold">Founder and Director</h3>
            <p className="text-gray-600 mb-2">Social Data Lab</p>
            <p>
              Founded the Social Data Lab to help organizations understand and leverage the social data revolution.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-semibold">Teaching</h3>
            <p className="text-gray-600 mb-2">Stanford University, UC Berkeley</p>
            <p>
              Teaches courses on big data, social media, and consumer behavior at leading universities.
            </p>
          </div>
        </div>
      </section>
      
      <section id="advisory" className="mb-16">
        <h2 className="text-2xl font-bold mb-6">Advisory Work</h2>
        <p className="text-lg mb-4">
          Andreas advises companies on how to transform data into better decisions, products, and user experiences. His clients include:
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
          <div className="bg-gray-100 p-4 rounded-lg text-center">Alibaba</div>
          <div className="bg-gray-100 p-4 rounded-lg text-center">BMW</div>
          <div className="bg-gray-100 p-4 rounded-lg text-center">GE</div>
          <div className="bg-gray-100 p-4 rounded-lg text-center">Lufthansa</div>
          <div className="bg-gray-100 p-4 rounded-lg text-center">MasterCard</div>
          <div className="bg-gray-100 p-4 rounded-lg text-center">Tencent</div>
          <div className="bg-gray-100 p-4 rounded-lg text-center">World Economic Forum</div>
          <div className="bg-gray-100 p-4 rounded-lg text-center">And more...</div>
        </div>
      </section>
    </div>
  )
} 