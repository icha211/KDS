'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Button from '@/components/Button';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function MenuPage() {
  const menuCategories = [
    {
      name: 'Appetizers',
      items: [
        { name: 'Spring Rolls', price: '$6.99', description: 'Crispy rolls with fresh vegetables' },
        { name: 'Satay Skewers', price: '$8.99', description: 'Grilled meat with peanut sauce' },
        { name: 'Shrimp Toast', price: '$7.99', description: 'Golden fried shrimp on toast' },
      ]
    },
    {
      name: 'Main Courses',
      items: [
        { name: 'Signature Curry', price: '$16.99', description: 'Rich aromatic curry with meat' },
        { name: 'Grilled Fish', price: '$18.99', description: 'Fresh fish with local spices' },
        { name: 'Noodle Delight', price: '$14.99', description: 'Stir-fried noodles with vegetables' },
      ]
    },
    {
      name: 'Desserts',
      items: [
        { name: 'Sticky Rice', price: '$5.99', description: 'Traditional sticky rice with mango' },
        { name: 'Chocolate Cake', price: '$6.99', description: 'Rich chocolate cake' },
        { name: 'Ice Cream', price: '$4.99', description: 'Homemade ice cream' },
      ]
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
            <h1 className="text-5xl font-bold text-dark mb-4">Our Menu</h1>
            <p className="text-xl text-gray-700">Discover our delicious culinary creations</p>
          </motion.div>

          <div className="space-y-16">
            {menuCategories.map((category, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
              >
                <h2 className="text-3xl font-bold text-primary mb-8">{category.name}</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {category.items.map((item, itemIdx) => (
                    <motion.div 
                      key={itemIdx}
                      className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition"
                      whileHover={{ y: -5 }}
                    >
                      <h3 className="text-xl font-bold text-dark mb-2">{item.name}</h3>
                      <p className="text-gray-600 mb-4">{item.description}</p>
                      <p className="text-primary font-bold text-lg">{item.price}</p>
                    </motion.div>
                  ))}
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
              <Button>Back to Home</Button>
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
