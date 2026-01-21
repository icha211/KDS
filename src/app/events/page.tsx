'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Button from '@/components/Button';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function EventsPage() {
  const events = [
    {
      date: 'January 20, 2026',
      title: 'Live Music Night',
      description: 'Enjoy traditional music performances while savoring our signature dishes.',
      image: '[Event Image 1]'
    },
    {
      date: 'January 25, 2026',
      title: 'Chef\'s Special Tasting Menu',
      description: 'Experience a curated 7-course tasting menu prepared by our head chef.',
      image: '[Event Image 2]'
    },
    {
      date: 'February 10, 2026',
      title: 'Valentine\'s Dinner',
      description: 'A romantic evening celebrating love with candlelight and exquisite cuisine.',
      image: '[Event Image 3]'
    },
    {
      date: 'February 28, 2026',
      title: 'Cooking Class',
      description: 'Learn to cook traditional dishes with our experienced chefs.',
      image: '[Event Image 4]'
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
            <h1 className="text-5xl font-bold text-dark mb-4">Our Events</h1>
            <p className="text-xl text-gray-700">Celebrate special moments with us</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {events.map((event, idx) => (
              <motion.div 
                key={idx}
                className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <div className="bg-primary bg-opacity-20 h-48 flex items-center justify-center">
                  <p className="text-lg text-dark text-opacity-60">{event.image}</p>
                </div>
                <div className="p-6">
                  <p className="text-primary font-semibold mb-2">{event.date}</p>
                  <h3 className="text-2xl font-bold text-dark mb-3">{event.title}</h3>
                  <p className="text-gray-700 mb-4">{event.description}</p>
                  <a href="https://wa.me/6281234567890" target="_blank" rel="noopener noreferrer">
                    <Button>Learn More</Button>
                  </a>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div 
            className="bg-dark text-light p-12 rounded-lg text-center mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            <h2 className="text-3xl font-bold text-primary mb-4">Private Events & Catering</h2>
            <p className="text-lg mb-6">
              Let us host your special event. From intimate gatherings to grand celebrations, we have the perfect venue and menu for you.
            </p>
            <a href="https://wa.me/6281234567890" target="_blank" rel="noopener noreferrer">
              <Button>Book Private Event</Button>
            </a>
          </motion.div>

          <motion.div 
            className="text-center"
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
