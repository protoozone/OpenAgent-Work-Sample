'use client';

import { useState } from 'react';

const API_BASE_URL = 'http://localhost:3001';

export default function Home() {
  // Attempts a basic Call and Response ping with App Controller

  const [response, setResponse] = useState<string | null>(null);

  const handlePing = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/ping`);
      const text = await res.text();
      setResponse(text);
    } catch (err) {
      
      // If failed, notifies backend is down
      setResponse('Error: could not reach backend');
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      
      {/* Heading */}
      <header className="text-center text-3xl font-bold px-[7.5%] py-16">Home Page</header>

      {/* Body */}
      <div className="flex-1 px-[7.5%] py-[5%] text-center">
        <p>This is for the Contact Us/Contacts List work sample.</p>

        <button onClick={handlePing}><a className="text-blue-600 underline">Ping backend</a></button>

        {response && <p>Backend says: <a className="text-blue-600">{response}</a></p>}

        <br></br>
        <a href="/Contact_Us" className="text-green-600 underline"> Contact Us </a>
        <br></br>
        <a href="/Contact_List" className="text-green-600 underline"> Contact List </a>
        <br></br>
      </div>

      {/* Footer */}
      <footer className="bg-green-600 text-white px-[7.5%] py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-sm">
        <span className="font-semibold">OpenAgent</span>
        <a href="/Contact_Us" className="underline">Contact Us</a>
        <span>© 2026 OpenAgent</span>
      </footer>
    </div>
  );
}
