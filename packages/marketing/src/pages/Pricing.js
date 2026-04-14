import React from 'react';
import { Link as RouterLink } from 'react-router-dom';

const tiers = [
  {
    title: 'Free',
    price: '0',
    description: ['10 users included', '2 GB of storage', 'Help center access', 'Email support'],
    buttonText: 'Sign up for free',
    buttonVariant: 'outlined',
  },
  {
    title: 'Pro',
    subheader: 'Most popular',
    price: '15',
    description: ['20 users included', '10 GB of storage', 'Help center access', 'Priority email support'],
    buttonText: 'Get started',
    buttonVariant: 'contained',
  },
  {
    title: 'Enterprise',
    price: '30',
    description: ['50 users included', '30 GB of storage', 'Help center access', 'Phone & email support'],
    buttonText: 'Contact us',
    buttonVariant: 'outlined',
  },
];

const footers = [
  { title: 'Company', description: ['Team', 'History', 'Contact us', 'Locations'] },
  { title: 'Features', description: ['Cool stuff', 'Random feature', 'Team feature', 'Developer stuff', 'Another one'] },
  { title: 'Resources', description: ['Resource', 'Resource name', 'Another resource', 'Final resource'] },
  { title: 'Legal', description: ['Privacy policy', 'Terms of use'] },
];

function Copyright() {
  return (
    <p className="text-center text-sm text-gray-500">
      {'Copyright © '}
      <a className="text-inherit hover:underline" href="https://material-ui.com/">
        Your Website
      </a>{' '}
      {new Date().getFullYear()}
      {'.'}
    </p>
  );
}

export default function Pricing() {
  return (
    <div className="bg-white min-h-screen font-sans text-gray-900">
      {/* Hero unit */}
      <main className="max-w-2xl mx-auto px-4 py-16 sm:py-24 text-center">
        <h1 className="text-5xl font-bold tracking-tight text-gray-900 sm:text-6xl mb-4">
          Pricing
        </h1>
        <p className="text-xl text-gray-600">
          Quickly build an effective pricing table for your potential customers
          with this layout. It's built with standard Tailwind utility classes.
        </p>
      </main>

      {/* Pricing Cards Container */}
      <section className="max-w-5xl mx-auto px-4 pb-12">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3 items-end">
          {tiers.map((tier) => (
            <div 
              key={tier.title} 
              className={`border rounded-lg shadow-sm flex flex-col overflow-hidden bg-white ${
                tier.title === 'Enterprise' ? 'sm:col-span-2 md:col-span-1' : ''
              }`}
            >
              {/* Card Header */}
              <div className="bg-gray-100 p-4 border-b text-center relative">
                <h3 className="text-2xl font-semibold">{tier.title}</h3>
                {tier.subheader && (
                  <p className="text-sm font-medium text-gray-600">{tier.subheader}</p>
                )}
                {tier.title === 'Pro' && (
                  <div className="absolute top-4 right-4 text-gray-600">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.54 1.118l-3.976-2.888a1 1 0 00-1.175 0l-3.976 2.888c-.784.57-1.838-.196-1.539-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                    </svg>
                  </div>
                )}
              </div>
              
              {/* Card Content */}
              <div className="p-6 flex-grow flex flex-col items-center">
                <div className="flex items-baseline mb-4">
                  <span className="text-4xl font-bold">${tier.price}</span>
                  <span className="text-xl text-gray-500 ml-1">/mo</span>
                </div>
                <ul className="space-y-2 mb-6">
                  {tier.description.map((line) => (
                    <li key={line} className="text-center text-gray-600">
                      {line}
                    </li>
                  ))}
                </ul>
                
                {/* Card Actions / Button */}
                <RouterLink
                  to="/auth/signup"
                  className={`w-full py-2 px-4 rounded-md text-center font-medium transition-colors ${
                    tier.buttonVariant === 'contained'
                      ? 'bg-blue-600 text-white hover:bg-blue-700'
                      : 'border border-blue-600 text-blue-600 hover:bg-blue-50'
                  }`}
                >
                  {tier.buttonText}
                </RouterLink>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="max-w-5xl mx-auto px-4 py-12 mt-12 border-t">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 text-center sm:text-left">
          {footers.map((footer) => (
            <div key={footer.title}>
              <h4 className="text-lg font-bold text-gray-900 mb-4">{footer.title}</h4>
              <ul className="space-y-2">
                {footer.description.map((item) => (
                  <li key={item}>
                    <a href="#" className="text-gray-500 hover:text-gray-900 transition-colors">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12">
          <Copyright />
        </div>
      </footer>
    </div>
  );
}
