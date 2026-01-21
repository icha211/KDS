'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Button from '@/components/Button';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function ContactPage() {
  const whatsappNumber = '6281234567890';
  const whatsappLink = `https://wa.me/${whatsappNumber}`;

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
            <h1 className="text-5xl font-bold text-dark mb-4">Contact Us</h1>
            <p className="text-xl text-gray-700">We&apos;d love to hear from you</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <motion.div 
              className="bg-white p-8 rounded-lg shadow-lg text-center"
              whileHover={{ y: -5 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
            >
              <div className="inline-block bg-primary bg-opacity-20 p-6 rounded-full mb-4">
                <svg className="w-8 h-8 text-primary" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773c.55 1.694 2.333 3.476 4.027 4.027l.773-1.548a1 1 0 011.06-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2.206A17.995 17.995 0 012 5.207V3z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-dark mb-2">Phone</h3>
              <a href="tel:+6281234567890" className="text-gray-700 hover:text-primary transition">
                +62 812 3456 7890
              </a>
            </motion.div>

            <motion.div 
              className="bg-white p-8 rounded-lg shadow-lg text-center"
              whileHover={{ y: -5 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <div className="inline-block bg-primary bg-opacity-20 p-6 rounded-full mb-4">
                <svg className="w-8 h-8 text-primary" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                  <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-dark mb-2">Email</h3>
              <a href="mailto:info@kdsrestaurant.com" className="text-gray-700 hover:text-primary transition">
                info@kdsrestaurant.com
              </a>
            </motion.div>

            <motion.div 
              className="bg-white p-8 rounded-lg shadow-lg text-center"
              whileHover={{ y: -5 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <div className="inline-block bg-primary bg-opacity-20 p-6 rounded-full mb-4">
                <svg className="w-8 h-8 text-primary" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-dark mb-2">Location</h3>
              <p className="text-gray-700">Jakarta, Indonesia</p>
            </motion.div>
          </div>

          <motion.div 
            className="max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {/* Contact Form */}
              <div className="bg-white p-8 rounded-lg shadow-lg">
                <h2 className="text-2xl font-bold text-dark mb-6">Send us a Message</h2>
                <form className="space-y-4">
                  <div>
                    <label className="block text-dark font-semibold mb-2">Name</label>
                    <input 
                      type="text" 
                      className="w-full border-2 border-gray-300 rounded-lg p-3 focus:border-primary focus:outline-none" 
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="block text-dark font-semibold mb-2">Email</label>
                    <input 
                      type="email" 
                      className="w-full border-2 border-gray-300 rounded-lg p-3 focus:border-primary focus:outline-none" 
                      placeholder="Your email"
                    />
                  </div>
                  <div>
                    <label className="block text-dark font-semibold mb-2">Subject</label>
                    <input 
                      type="text" 
                      className="w-full border-2 border-gray-300 rounded-lg p-3 focus:border-primary focus:outline-none" 
                      placeholder="Message subject"
                    />
                  </div>
                  <div>
                    <label className="block text-dark font-semibold mb-2">Message</label>
                    <textarea 
                      rows={4}
                      className="w-full border-2 border-gray-300 rounded-lg p-3 focus:border-primary focus:outline-none" 
                      placeholder="Your message"
                    ></textarea>
                  </div>
                  <Button>Send Message</Button>
                </form>
              </div>

              {/* Quick Actions */}
              <div className="space-y-6">
                <div className="bg-primary bg-opacity-10 border-2 border-primary p-8 rounded-lg">
                  <h3 className="text-2xl font-bold text-dark mb-4">Quick Actions</h3>
                  
                  <div className="space-y-4">
                    <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                      <Button>Chat on WhatsApp</Button>
                    </a>
                    
                    <a href="tel:+6281234567890" className="block">
                      <Button variant="secondary">Call Us</Button>
                    </a>

                    <Link href="/reservation">
                      <Button variant="secondary">Book a Table</Button>
                    </Link>
                  </div>
                </div>

                <div className="bg-dark text-light p-8 rounded-lg">
                  <h3 className="text-xl font-bold text-primary mb-4">Business Hours</h3>
                  <ul className="space-y-2 text-light text-opacity-80">
                    <li>Monday - Friday: 10 AM - 11 PM</li>
                    <li>Saturday: 10 AM - 12 AM</li>
                    <li>Sunday: 10 AM - 11 PM</li>
                    <li className="pt-4 text-primary font-semibold">
                      Closed on selected holidays
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            className="text-center mt-12"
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
