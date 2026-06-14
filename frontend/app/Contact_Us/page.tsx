'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

const API_BASE_URL = 'http://localhost:3001';

export default function ContactUsPage() {
  const router = useRouter();

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [note, setNote] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};

    // Regex expects any lower and capital letters and only hyphens or commas, nothing else
    const nameRegex = /^[A-Za-z\s,'-]+$/;

    if (!firstName.trim()) {
      // If no first name is given, error
      newErrors.firstName = 'First name is required';
    } else if (firstName.length > 100) {
      // If no first name is more than 100, error
      newErrors.firstName = 'First name is too long';
    } else if (!nameRegex.test(firstName)) {
      // If no first name contains alternate special symbols (e.g. %), error
      newErrors.firstName = 'First name can only contain letters, hyphens, commas and apostrophes';
    }

    // If no last name is given, error
    if (!lastName.trim()) {
      newErrors.lastName = 'Last name is required';
    } else if (lastName.length > 100) {
      // If no first name is more than 100, error
      newErrors.lastName = 'Last name is too long';
    } else if (!nameRegex.test(lastName)) {
      // If no first name contains alternate special symbols (e.g. %), error
      newErrors.lastName = 'Last name can only contain letters, hyphens, commas and apostrophes';
    }

    // If no email is given, error
    if (!email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      // Regex expects <string>@<string>.<string> (TLD min 2 chars)
      // Elif email invalid, error
      newErrors.email = 'Enter a valid email address';
    }

    // Regex expects +61 or 0, then 4, then 8 digits
    const phoneRegex = /^(\+?61|0)4\d{8}$/;

    if (!phone.trim()) {
      // If no phone, error
      newErrors.phone = 'Phone number is required';
    } else if (!phoneRegex.test(phone.replace(/\s/g, ''))) {
      // Elif phone invalid, error
      newErrors.phone = 'Enter a valid Australian mobile number';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  
  const handleSubmit = async () => {
    // Don't submit if the data has errors
    if (!validate()) return;

    // Otherwise try pushing it
    setSubmitting(true);
    try {
      const res = await fetch(`${API_BASE_URL}/contacts`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName,
          lastName,
          email,
          phone,
          note,
        }),
      });

      if (res.ok) {
        // If clear, go to thanks with their first name 
        router.push(`/thanks?name=${encodeURIComponent(firstName)}`);
      } else {
        const errData = await res.json().catch(() => null);
        alert(errData?.message || 'Something went wrong. Please try again.');
      }
    } catch (err) {
      // Otherwise leave it
      alert('Could not reach the server. Please try again later.');
    } finally {
      setSubmitting(false);
    }
  };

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
          <a href="/Contact_Us" className="text-green-600"><strong>Contact Us</strong></a>
        </nav>
      </header>

      {/* Title */}
      <h1 className="text-3xl font-bold px-[7.5%] pb-[5%] pt-4">
        Contact us, we love to hear from you
      </h1>

      {/* Two-column body, stacking on mobile */}
      <div className="flex-1 flex flex-col md:flex-row gap-8 px-[7.5%] pb-8">

        {/* Left column: Company Details */}
        <div className="flex-1 space-y-6">
          <div>
            <p>Welcome to OpenAgent. We've been around since 2013, and our vision is to make it easy for people to buy, sell and own property.</p>
          </div>

          <div>
            <p>Here are the different ways you can contact us.</p>
          </div>

          <div>
            <h2 className="font-semibold underline">Contact Us Details</h2>
          </div>

          <div>
            <p><strong>Phone:</strong> 13 24 34</p>
            <p><strong>Email:</strong>  support@openagent.com.au</p>
          </div>

          <div>
            <p>For media enquiries, please visit our <a href="/Media_And_Press" className="text-green-600">Media and Press</a> page.</p>
          </div>

          <div>
            <h2 className="font-semibold underline">Postal Address</h2>
          </div>

          <div>
            <p>PO Box 419, Alexandria NSW 1435</p>
          </div>

          <div>
            <h2 className="font-semibold underline">Contact Centre Hours of Operation</h2>
          </div>
            
          <div>
            <p>Monday - Friday 8:30 - 5:00</p>
          </div>
        </div>

        {/* Right column: Contact Submission Form */}
        <div className="flex-1 p-6 space-y-4 bg-gray-100 px-[2.5%] py-[2.5%]">
          <p>Fill in your details and we'll be in touch right away. Or if you prefer, call us on 13 24 34</p>

          <div>
            <input
              className="w-full border rounded p-2"
              placeholder="First name"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
            />
            {errors.firstName && <p className="text-red-600 text-sm mt-1">{errors.firstName}</p>}
          </div>

          <div>
            <input
              className="w-full border rounded p-2"
              placeholder="Last name"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
            />
            {errors.lastName && <p className="text-red-600 text-sm mt-1">{errors.lastName}</p>}
          </div>

          <div>
            <input
              className="w-full border rounded p-2"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            {errors.email && <p className="text-red-600 text-sm mt-1">{errors.email}</p>}
          </div>

          <div>
            <input
              className="w-full border rounded p-2"
              placeholder="Phone number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
            {errors.phone && <p className="text-red-600 text-sm mt-1">{errors.phone}</p>}
          </div>

          <textarea
            className="w-full border rounded p-2"
            placeholder="What do you want to speak to us about"
            rows={4}
            value={note}
            onChange={(e) => setNote(e.target.value)}
          />

          {/* Submission Button */}
          <button
            onClick={handleSubmit}
            disabled={submitting}
            className="w-full bg-green-600 text-white py-2 rounded disabled:opacity-60"
          >
            {submitting ? 'SENDING...' : 'SEND MESSAGE'}
          </button>

          <p className="text-xs text-gray-500">
            By sending a message you agree to the <a href="/terms" className="text-green-600 underline">Terms and Conditions</a> and <a href="/privacy" className="text-green-600 underline">Privacy Policy</a>
          </p>
        </div>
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