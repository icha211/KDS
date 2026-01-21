'use client';

import Link from 'next/link';

export default function Footer() {
  const whatsappNumber = '6281234567890'; // Replace with actual WhatsApp number
  const whatsappLink = `https://wa.me/${whatsappNumber}`;

  return (
    <footer className="bg-dark text-light py-12">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-primary text-xl font-bold mb-4">KDS</h3>
            <p className="text-light text-opacity-70">Atlats by Kedai dari Sebrang - Experience authentic cuisine with modern elegance.</p>
          </div>
          
          <div>
            <h4 className="text-primary font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-light text-opacity-70">
              <li><Link href="/" className="hover:text-primary transition">Home</Link></li>
              <li><Link href="/menu" className="hover:text-primary transition">Menu</Link></li>
              <li><Link href="/events" className="hover:text-primary transition">Events</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-primary font-semibold mb-4">More</h4>
            <ul className="space-y-2 text-light text-opacity-70">
              <li><Link href="/locations" className="hover:text-primary transition">Locations</Link></li>
              <li><Link href="/contact" className="hover:text-primary transition">Contact Us</Link></li>
              <li><a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition">WhatsApp</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-primary font-semibold mb-4">Follow Us</h4>
            <div className="space-y-2 text-light text-opacity-70">
              <p>Instagram | Facebook</p>
              <p>TikTok | YouTube</p>
            </div>
          </div>
        </div>

        <div className="border-t border-primary border-opacity-20 pt-8 text-center text-light text-opacity-60">
          <p>&copy; 2026 KDS - Atlats by Kedai dari Sebrang. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
