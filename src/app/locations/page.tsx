'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Button from '@/components/Button';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function LocationsPage() {
  const locations = [
    {
      name: 'Main Restaurant',
      address: 'Jl. Main Street No. 123, Jakarta, Indonesia',
      phone: '+62 812 3456 7890',
      hours: 'Mon - Sun: 10 AM - 11 PM',
      mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3960.1234567890!2d106.8234567!3d-6.2158789!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1sKDS%20Main!2s'
    },
    {
      name: 'Branch Location',
      address: 'Jl. Secondary Street No. 456, Jakarta, Indonesia',
      phone: '+62 812 3456 7891',
      hours: 'Mon - Sun: 11 AM - 10 PM',
      mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3960.1234567890!2d106.8334567!3d-6.2258789!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1sKDS%20Branch!2s'
    },
  ];

  return (
    <main className="bg-light">
      <Navbar />
      
      <section className="min-h-screen pt-24 pb-20">
        <div className="container-custom">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-5xl font-bold text-dark mb-4">Our Locations</h1>
            <p className="text-xl text-gray-700">Visit us at any of our convenient locations</p>
          </motion.div>

          <div className="space-y-16">
            {locations.map((location, idx) => (
              <motion.div 
                key={idx}
                className="bg-white rounded-lg shadow-lg overflow-hidden"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
                  <div className="bg-gray-800 h-80">
                    <iframe 
                      width="100%" 
                      height="100%" 
                      frameBorder="0" 
                      src={location.mapUrl}
                      allowFullScreen="" 
                      loading="lazy" 
                      referrerPolicy="no-referrer-when-downgrade"
                    ></iframe>
                  </div>
                  <div className="p-8 flex flex-col justify-center">
                    <h2 className="text-3xl font-bold text-dark mb-6">{location.name}</h2>
                    
                    <div className="space-y-4 mb-8">
                      <div>
                        <p className="text-primary font-semibold mb-1">Address</p>
                        <p className="text-gray-700">{location.address}</p>
                      </div>
                      <div>
                        <p className="text-primary font-semibold mb-1">Phone</p>
                        <a href={`tel:${location.phone}`} className="text-gray-700 hover:text-primary transition">
                          {location.phone}
                        </a>
                      </div>
                      <div>
                        <p className="text-primary font-semibold mb-1">Hours</p>
                        <p className="text-gray-700">{location.hours}</p>
                      </div>
                    </div>

                    <a href="https://wa.me/6281234567890" target="_blank" rel="noopener noreferrer">
                      <Button>Book a Table</Button>
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div 
            className="text-center mt-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            <Link href="/">
              <Button variant="secondary">Back to Home</Button>
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
