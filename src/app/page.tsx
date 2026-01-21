'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Button from '@/components/Button';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function Home() {
  const whatsappNumber = '6281234567890'; // Replace with actual WhatsApp number
  const whatsappLink = `https://wa.me/${whatsappNumber}`;

  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 },
  };

  return (
    <main className="bg-light">
      <Navbar />

      {/* Page 1: Hero Section */}
      <section className="min-h-screen bg-gradient-to-br from-dark to-gray-900 text-light flex items-center justify-center pt-16">
        <div className="container-custom text-center">
          <motion.h1 
            className="text-5xl md:text-6xl font-bold mb-6 text-primary"
            {...fadeInUp}
          >
            KDS
          </motion.h1>
          <motion.p 
            className="text-xl md:text-2xl mb-12 text-light text-opacity-80"
            {...fadeInUp}
          >
            Atlats by Kedai dari Sebrang - Experience Authentic Cuisine
          </motion.p>
          
          <motion.div 
            className="flex flex-col md:flex-row gap-6 justify-center"
            {...fadeInUp}
          >
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
              <Button>Book a Table</Button>
            </a>
            <Link href="/menu">
              <Button variant="secondary">View Menu</Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Page 2: About Us */}
      <section className="py-20 bg-light">
        <div className="container-custom">
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <div>
              <h2 className="text-4xl font-bold text-dark mb-6">About Us</h2>
              <p className="text-lg text-gray-700 mb-4">
                KDS - Atlats by Kedai dari Sebrang is more than just a restaurant. It&apos;s a culinary journey through traditional and modern flavors, crafted with passion and served with warmth.
              </p>
              <p className="text-lg text-gray-700">
                Our commitment is to provide an unforgettable dining experience, where every dish tells a story and every moment is cherished.
              </p>
            </div>
            <div className="bg-primary bg-opacity-20 h-80 rounded-lg flex items-center justify-center">
              <p className="text-xl text-dark text-opacity-60">[Restaurant Image]</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Page 3: Google Reviews */}
      <section className="py-20 bg-dark text-light">
        <div className="container-custom">
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            <h2 className="text-4xl font-bold text-primary mb-6">What Our Guests Say</h2>
            <p className="text-xl text-light text-opacity-70">Google Reviews</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((review) => (
              <motion.div 
                key={review}
                className="bg-gray-800 p-8 rounded-lg"
                whileHover={{ y: -10 }}
              >
                <div className="flex items-center mb-4">
                  <div className="text-primary text-2xl">★★★★★</div>
                </div>
                <p className="text-light text-opacity-80 mb-4">
                  &quot;Exceptional dining experience! The flavors are incredible and the service is outstanding.&quot;
                </p>
                <p className="text-primary font-semibold">Guest Name</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Page 4: Signature Menu */}
      <section className="py-20 bg-light">
        <div className="container-custom">
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            <h2 className="text-4xl font-bold text-dark mb-6">Signature Menu</h2>
            <p className="text-lg text-gray-700 mb-8">Discover our most beloved dishes</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {[1, 2, 3].map((dish) => (
              <motion.div 
                key={dish}
                className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition"
                whileHover={{ y: -5 }}
              >
                <div className="bg-primary bg-opacity-20 h-48 flex items-center justify-center">
                  <p className="text-lg text-dark text-opacity-60">[Dish Image {dish}]</p>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-dark mb-2">Signature Dish {dish}</h3>
                  <p className="text-gray-700 mb-4">A delightful blend of flavors that represents the essence of our cuisine.</p>
                  <p className="text-primary font-semibold">$18.99</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center">
            <Link href="/menu">
              <Button>View More Menu</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Page 5: Previous Events */}
      <section className="py-20 bg-dark text-light">
        <div className="container-custom">
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            <h2 className="text-4xl font-bold text-primary mb-6">Past Events</h2>
            <p className="text-lg text-light text-opacity-70">Memorable moments from our restaurant</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {[1, 2].map((event) => (
              <motion.div 
                key={event}
                className="bg-gray-800 rounded-lg overflow-hidden hover:shadow-2xl transition"
                whileHover={{ y: -5 }}
              >
                <div className="bg-primary bg-opacity-20 h-64 flex items-center justify-center">
                  <p className="text-lg text-light text-opacity-60">[Event Photo {event}]</p>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-primary mb-2">Event {event}</h3>
                  <p className="text-light text-opacity-80">Experience the joy and elegance of our special gatherings and celebrations.</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center">
            <Link href="/events">
              <Button>More Info</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Page 6: Book a Table */}
      <section className="py-20 bg-light">
        <div className="container-custom">
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <div className="bg-primary bg-opacity-20 h-80 rounded-lg flex items-center justify-center">
              <p className="text-xl text-dark text-opacity-60">[Table Photo]</p>
            </div>
            <div>
              <h2 className="text-4xl font-bold text-dark mb-6">Reserve Your Table</h2>
              <p className="text-lg text-gray-700 mb-8">
                Join us for an unforgettable dining experience. Whether it&apos;s a special occasion or a casual dinner, we&apos;re ready to welcome you.
              </p>
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                <Button>Book a Table Now</Button>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Page 7: Location */}
      <section className="py-20 bg-dark text-light">
        <div className="container-custom">
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            <h2 className="text-4xl font-bold text-primary mb-6">Find Us</h2>
          </motion.div>

          <div className="bg-gray-800 rounded-lg overflow-hidden h-96">
            <iframe 
              width="100%" 
              height="100%" 
              frameBorder="0" 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3960.1234567890!2d106.8234567!3d-6.2158789!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1sKDS%20-%20Atlats%20by%20Kedai%20dari%20Sebrang!2s" 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </section>

      {/* Page 8: Contact Us */}
      <section className="py-20 bg-light">
        <div className="container-custom">
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            <h2 className="text-4xl font-bold text-dark mb-6">Get In Touch</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div 
              className="text-center"
              whileHover={{ y: -5 }}
            >
              <div className="inline-block bg-primary bg-opacity-20 p-6 rounded-full mb-4">
                <svg className="w-8 h-8 text-primary" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773c.55 1.694 2.333 3.476 4.027 4.027l.773-1.548a1 1 0 011.06-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2.206A17.995 17.995 0 012 5.207V3z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-dark mb-2">Phone</h3>
              <p className="text-gray-700">+62 812 3456 7890</p>
            </motion.div>

            <motion.div 
              className="text-center"
              whileHover={{ y: -5 }}
            >
              <div className="inline-block bg-primary bg-opacity-20 p-6 rounded-full mb-4">
                <svg className="w-8 h-8 text-primary" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                  <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-dark mb-2">Email</h3>
              <p className="text-gray-700">info@kdsrestaurant.com</p>
            </motion.div>

            <motion.div 
              className="text-center"
              whileHover={{ y: -5 }}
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
            className="mt-12 max-w-2xl mx-auto bg-white p-8 rounded-lg shadow-lg"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            <form className="space-y-6">
              <div>
                <label className="block text-dark font-semibold mb-2">Name</label>
                <input type="text" className="w-full border-2 border-gray-300 rounded-lg p-3 focus:border-primary focus:outline-none" />
              </div>
              <div>
                <label className="block text-dark font-semibold mb-2">Email</label>
                <input type="email" className="w-full border-2 border-gray-300 rounded-lg p-3 focus:border-primary focus:outline-none" />
              </div>
              <div>
                <label className="block text-dark font-semibold mb-2">Message</label>
                <textarea rows={5} className="w-full border-2 border-gray-300 rounded-lg p-3 focus:border-primary focus:outline-none"></textarea>
              </div>
              <Button>Send Message</Button>
            </form>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
