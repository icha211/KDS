'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full bg-dark text-light z-50 shadow-lg">
      <div className="container-custom flex justify-between items-center h-16">
        <div className="text-2xl font-bold text-primary">KDS</div>
        
        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-8">
          <Link href="/" className="hover:text-primary transition">Home</Link>
          <Link href="/menu" className="hover:text-primary transition">Menu</Link>
          <Link href="/reservation" className="hover:text-primary transition">Reservation</Link>
          <Link href="/events" className="hover:text-primary transition">Events</Link>
          <Link href="/locations" className="hover:text-primary transition">Locations</Link>
          <Link href="/contact" className="hover:text-primary transition">Contact</Link>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden"
          onClick={() => setIsOpen(!isOpen)}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-dark border-t border-primary">
          <div className="flex flex-col space-y-4 p-4">
            <Link href="/" className="hover:text-primary transition">Home</Link>
            <Link href="/menu" className="hover:text-primary transition">Menu</Link>
            <Link href="/reservation" className="hover:text-primary transition">Reservation</Link>
            <Link href="/events" className="hover:text-primary transition">Events</Link>
            <Link href="/locations" className="hover:text-primary transition">Locations</Link>
            <Link href="/contact" className="hover:text-primary transition">Contact</Link>
          </div>
        </div>
      )}
    </nav>
  );
}
