import React from 'react';
import { motion } from 'framer-motion';
import { Phone, MessageCircle } from 'lucide-react';

const CTA = () => {
  return (
    <section className="py-20 bg-navy relative overflow-hidden">
      {/* Decorative shapes */}
      <div className="absolute right-0 top-0 w-64 h-64 bg-gold/5 rounded-full blur-3xl -z-0" />
      <div className="absolute left-0 bottom-0 w-80 h-80 bg-slate-800/20 rounded-full blur-3xl -z-0" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-8"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-white leading-tight">
            Ready to Find Your Home Away from Home?
          </h2>
          
          <p className="text-lg text-slate-300 max-w-2xl mx-auto">
            For room availability, rent details, or visit booking, contact Solanki PG Room today. We are happy to help you with your stay in Kota.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <a
              href="https://wa.me/917568982194?text=Hello%20Solanki%20PG%20Room,%20I'm%20interested%20in%20room%20availability%20and%20pricing.%20Please%20guide%20me."
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gold hover:bg-gold-dark text-navy font-bold px-8 py-4 rounded-full flex items-center justify-center space-x-2.5 transition-all duration-200 hover:-translate-y-0.5 shadow-lg shadow-gold/25 w-full sm:w-auto"
            >
              <MessageCircle size={20} strokeWidth={2.5} />
              <span>WhatsApp Now</span>
            </a>
            
            <a
              href="tel:+917568982194"
              className="border-2 border-white hover:border-gold hover:text-gold text-white font-bold px-8 py-4 rounded-full flex items-center justify-center space-x-2.5 transition-all duration-200 hover:-translate-y-0.5 w-full sm:w-auto"
            >
              <Phone size={20} />
              <span>Call Us Now</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;
