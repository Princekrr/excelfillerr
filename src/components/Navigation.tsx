'use client';

import Link from 'next/link';

export default function Navigation() {
  return (
    <nav className="bg-blue-600 text-white p-4 shadow-lg">
      <div className="flex gap-6 max-w-6xl mx-auto">
        <Link href="/" className="hover:bg-blue-700 px-3 py-2 rounded transition">
          🏠 Home
        </Link>
        <Link href="/upload" className="hover:bg-blue-700 px-3 py-2 rounded transition">
          📤 Upload Excel
        </Link>
        <Link href="/fill" className="hover:bg-blue-700 px-3 py-2 rounded transition">
          ✏️ Fill Data
        </Link>
        <Link href="/download" className="hover:bg-blue-700 px-3 py-2 rounded transition">
          📥 Download
        </Link>
      </div>
    </nav>
  );
}