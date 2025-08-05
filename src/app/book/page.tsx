import React from 'react'

export default function EnglishBookPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 text-center">Data for the People</h1>
        
        {/* Book cover and download section */}
        <div className="flex flex-col md:flex-row gap-8 mb-8">
          <div className="md:w-1/3">
            <img 
              src="/images/data-for-the-people-cover.jpg" 
              alt="Data for the People Book Cover"
              className="w-full max-w-sm mx-auto rounded-lg shadow-lg"
            />
          </div>
          
          <div className="md:w-2/3">
            <p className="text-lg mb-6">
              Read the complete book online or download it as a PDF.
            </p>
            
            <a 
              href="/books/data-for-the-people-en.pdf"
              download
              className="inline-block bg-book-600 text-white px-6 py-3 rounded-lg hover:bg-book-700 transition-colors mb-4"
            >
              Download PDF (Free)
            </a>
          </div>
        </div>
        
        {/* Embedded PDF viewer */}
        <div className="w-full border rounded-lg overflow-hidden bg-white">
          <object
            data="/books/data-for-the-people-en.pdf"
            type="application/pdf"
            width="100%"
            height="800px"
            className="min-h-[600px]"
          >
            <div className="p-8 text-center">
              <p className="mb-4">Your browser doesn't support PDF viewing.</p>
              <a 
                href="/books/data-for-the-people.pdf" 
                className="text-book-600 underline hover:text-book-800"
              >
                Click here to download the PDF instead
              </a>
            </div>
          </object>
        </div>
      </div>
    </div>
  )
} 