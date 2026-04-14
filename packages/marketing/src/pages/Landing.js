import React from 'react';
import { Link } from 'react-router-dom';

const cards = [1, 2, 3, 4, 5, 6, 7, 8, 9];

function Copyright() {
  return (
    <p className="text-center text-sm text-gray-500 mt-4">
      {'Copyright © '}
      <Link to="/" className="text-inherit hover:underline">
        Your Website
      </Link>{' '}
      {new Date().getFullYear()}
      {'.'}
    </p>
  );
}

export default function Album() {
  return (
    <div className="flex flex-col min-h-screen bg-white text-gray-900">
      <main className="flex-grow">
        {/* Hero unit */}
        <section className="bg-white py-16 px-4 sm:py-24">
          <div className="max-w-2xl mx-auto">
            <h1 className="text-5xl font-bold tracking-tight text-center text-gray-900 mb-4 sm:text-6xl">
              Home Page
            </h1>
            <p className="text-xl text-gray-600 text-center leading-relaxed">
              Something short and leading about the collection below—its
              contents, the creator, etc. Make it short and sweet, but not too
              short so folks don't simply skip over it entirely.
            </p>
            <div className="mt-8 flex justify-center gap-4">
              <Link to="/pricing">
                <button className="px-6 py-2 bg-blue-600 text-white font-medium rounded shadow hover:bg-blue-700 transition">
                  Pricing
                </button>
              </Link>
              <Link to="/pricing">
                <button className="px-6 py-2 border border-blue-600 text-blue-600 font-medium rounded hover:bg-blue-50 transition">
                  Pricing
                </button>
              </Link>
            </div>
          </div>
        </section>

        {/* Card Grid */}
        <div className="max-w-5xl mx-auto px-4 py-16">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3">
            {cards.map((card) => (
              <div key={card} className="flex flex-col h-full border rounded-lg shadow-sm overflow-hidden bg-white">
                {/* 16:9 Aspect Ratio Image */}
                <div className="relative pt-[56.25%]">
                  <img
                    className="absolute inset-0 w-full h-full object-cover"
                    src={`https://picsum.photos/seed/${card}/400/225`}
                    alt="Image title"
                  />
                </div>
                
                {/* Card Content */}
                <div className="p-6 flex-grow">
                  <h2 className="text-2xl font-bold mb-2">Heading</h2>
                  <p className="text-gray-600 text-base">
                    This is a media card. You can use this section to describe
                    the content.
                  </p>
                </div>

                {/* Card Actions */}
                <div className="p-4 flex gap-2 border-t">
                  <button className="text-blue-600 text-sm font-bold uppercase hover:bg-blue-50 px-3 py-1 rounded transition">
                    View
                  </button>
                  <button className="text-blue-600 text-sm font-bold uppercase hover:bg-blue-50 px-3 py-1 rounded transition">
                    Edit
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t py-12 px-4 mt-auto">
        <h6 className="text-lg font-bold text-center mb-2">Footer</h6>
        <p className="text-center text-gray-500 leading-6">
          Something here to give the footer a purpose!
        </p>
        <Copyright />
      </footer>
    </div>
  );
}
