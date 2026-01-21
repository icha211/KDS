'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Button from '@/components/Button';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function ReservationPage() {
  const whatsappNumber = '6281234567890'; // Replace with actual WhatsApp number
  const whatsappLink = `https://wa.me/${whatsappNumber}`;

  return (
    <main className="bg-light">
      <Navbar />
      
      <section className="min-h-screen pt-24 pb-20 flex items-center">
        <div className="container-custom w-full">
          <motion.div 
            className="max-w-2xl mx-auto text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-5xl font-bold text-dark mb-6">Reserve Your Table</h1>
            <p className="text-xl text-gray-700 mb-12">
              We&apos;d love to have you dine with us! Book your table through WhatsApp and we&apos;ll confirm your reservation shortly.
            </p>

            <motion.div 
              className="bg-white p-12 rounded-lg shadow-2xl mb-8"
              whileHover={{ y: -5 }}
            >
              <div className="mb-8">
                <svg className="w-24 h-24 mx-auto text-primary mb-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.67-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421-7.403h-.004a9.87 9.87 0 00-4.934 1.263c-1.528.798-2.846 1.95-3.831 3.352-.987 1.401-1.55 3.006-1.55 4.734 0 1.093.199 2.156.585 3.168l-.623 2.271 2.344-.598c.949.531 2.004.844 3.124.844 1.098 0 2.153-.286 3.077-.834 1.528-.796 2.846-1.945 3.83-3.345.985-1.401 1.548-3.002 1.548-4.73 0-1.088-.196-2.148-.578-3.158zm0-6.06C6.75.334 0 7.084 0 15.167 0 23.25 6.75 30 15 30s15-6.75 15-14.833S23.25.334 15 .334z"/>
                </svg>
              </div>

              <h2 className="text-2xl font-bold text-dark mb-4">Chat with us on WhatsApp</h2>
              <p className="text-gray-700 mb-8">
                Click the button below to start a conversation with our team. We&apos;ll help you find the perfect time for your reservation!
              </p>

              <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                <Button>Open WhatsApp</Button>
              </a>
            </motion.div>

            <motion.div 
              className="bg-primary bg-opacity-10 border-2 border-primary p-8 rounded-lg mb-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
            >
              <h3 className="text-lg font-bold text-dark mb-4">Reservation Information</h3>
              <ul className="text-left text-gray-700 space-y-3">
                <li><strong>Hours:</strong> Monday - Sunday, 10 AM - 11 PM</li>
                <li><strong>Best for groups:</strong> Up to 50 people</li>
                <li><strong>Private dining:</strong> Available for special occasions</li>
                <li><strong>Parking:</strong> Available on-site</li>
              </ul>
            </motion.div>

            <div className="text-center">
              <Link href="/">
                <Button variant="secondary">Back to Home</Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
