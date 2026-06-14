'use client';

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';

function ThanksContent() {

    // Gets name from params
  const searchParams = useSearchParams();
  const name = searchParams.get('name');

  // Returns body component lest docker gets unhappy
  return (

    // Body 
    <div className="flex-1 px-[7.5%] py-[10%] text-center">
      <h1 className="text-3xl font-bold mb-4">
        Thank you{name ? `, ${name}` : ''}!
      </h1>
      <p>We've received your message and will be in touch shortly.</p>
      <br></br>
      <p>
        If you would prefer to call in to{' '}
        <a href="/Contact_Us" className="text-green-600 underline">Contact Us</a>
        , please reach out via <strong>13 24 34</strong><br />
        anytime between <strong>Monday - Friday 8:30 - 5:00</strong>.
      </p>
    </div>
  );
}

export default function ThanksPage() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="flex items-center px-[7.5%] py-4">
        <nav className="flex items-center gap-2 text-sm text-gray-600">
          <a href="/" aria-label="Home">
            <img src="/Home_Icon.png" alt="Home" className="h-6 w-6" />
          </a>
          <span>{'>'}</span>
          <a href="/About_Us"><strong>About Us</strong></a>
          <span>{'>'}</span>
          <a href="/Contact_Us"><strong>Contact Us</strong></a>
          <span>{'>'}</span>
          <a className="text-green-600"><strong>Thank You</strong></a>
        </nav>
      </header>

        {/* Body goes here */}
      <Suspense fallback={<div className="flex-1 px-[7.5%] py-[10%] text-center">Loading...</div>}>
        <ThanksContent />
      </Suspense>

      {/* Footer */}
      <footer className="bg-green-600 text-white px-[7.5%] py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-sm">
        <span className="font-semibold">OpenAgent</span>
        <a href="/Contact_Us" className="underline">Contact Us</a>
        <span>© 2026 OpenAgent</span>
      </footer>
    </div>
  );
}