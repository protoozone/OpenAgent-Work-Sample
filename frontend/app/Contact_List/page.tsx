'use client';

import { useEffect, useState } from 'react';

const API_BASE_URL = 'http://localhost:3001';

type Contact = {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  note: string;
  verified: boolean;
  createdAt: string;
};

export default function ContactListPage() {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(true);

  // UseEffect to retrieve contact data
  useEffect(() => {
    fetch(`${API_BASE_URL}/contacts`)
      .then((res) => res.json())
      .then((data) => setContacts(data))
      .finally(() => setLoading(false));
  }, []);

  // Attempts to verify a contact
  const handleVerify = async (id: number) => {
    try {
      const res = await fetch(`${API_BASE_URL}/contacts/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ verified: true }),
      });

      if (res.ok) {
        setContacts((prev) =>
          prev.map((c) => (c.id === id ? { ...c, verified: true } : c))
        );
      } else {
        alert('Failed to verify contact');
      }
    } catch (err) {
      alert('Could not reach the server. Is the backend running?');
    }
  };

  // Attempts to delete a contact
  const handleDelete = async (id: number) => {
    try {
      const res = await fetch(`${API_BASE_URL}/contacts/${id}`, { method: 'DELETE' });

      if (res.ok) {
        setContacts((prev) => prev.filter((c) => c.id !== id));
      } else {
        alert('Failed to delete contact');
      }
    } catch (err) {
      alert('Could not reach the server. Is the backend running?');
    }
  };

  // If awaiting backend response, returns loading
  if (loading) return <p className="px-[7.5%] py-8">Loading...</p>;

  return (
    <div className="min-h-screen flex flex-col">

      {/* Header */}
      <header className="flex items-center px-[7.5%] py-4">
        <nav className="flex items-center gap-2 text-sm text-gray-600">
          <a href="/" aria-label="Home">
            <img src="/Home_Icon.png" alt="Home" className="h-6 w-6" />
          </a>
          <span>{'>'}</span>
          <a href="/Admin"><strong>Admin</strong></a>
          <span>{'>'}</span>
          <a href="/Contact_List" className="text-green-600"><strong>Contact List</strong></a>
        </nav>
      </header>

      {/* Title */}
      <h1 className="text-3xl font-bold px-[7.5%] pb-[5%] pt-4">
        Contact List
      </h1>

      {/* Table Body */}
      <div className="flex-1 px-[7.5%] pb-8 overflow-x-auto">
        <table className="w-full border-collapse table-fixed min-w-[700px]">
          <thead>
            <tr className="bg-green-600 text-white">
              <th className="text-left p-3 w-1/6">Name</th>
              <th className="text-left p-3 w-1/6">Phone</th>
              <th className="text-left p-3 w-1/5">Email</th>
              <th className="text-left p-3 w-1/3">Enquiry</th>
              <th className="text-left p-3 w-1/12">Verified</th>
              <th className="text-left p-3 w-1/6">Actions</th>
            </tr>
          </thead>
          <tbody>
            {contacts.length === 0 && (
              <tr>
                <td colSpan={6} className="p-3 text-center text-gray-500">
                  No contacts yet.
                </td>
              </tr>
            )}

            {contacts.map((contact, index) => (
              // Table Entries
              <tr
                key={contact.id}
                className={index % 2 === 0 ? 'bg-white text-black' : 'bg-gray-100 text-black'}
              >
                <td className="p-3">{contact.firstName} {contact.lastName}</td>
                <td className="p-3">{contact.phone}</td>
                <td className="p-3">{contact.email}</td>
                <td className="p-3">{contact.note}</td>
                <td className="p-3">{contact.verified ? 'Yes' : 'No'}</td>

                
                {/* Button Elements */}
                <td className="p-3 flex gap-2">
                  <button
                    onClick={() => handleVerify(contact.id)}
                    disabled={contact.verified}
                    className="border rounded px-3 py-1 disabled:opacity-40"
                  >
                    Mark as verified
                  </button>
                  <button
                    onClick={() => handleDelete(contact.id)}
                    className="border rounded px-3 py-1 text-red-600"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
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