import React from 'react';
import { motion } from 'framer-motion';
import { Maximize2 } from 'lucide-react';
import room1 from '../assets/room1.jpg';
import room2 from '../assets/room2.jpg';
import room3 from '../assets/room3.jpg';
import room4 from '../assets/room4.jpg';

const Gallery = () => {
  const images = [
    { src: room1, title: 'Single Bed Study Setup', category: 'Single Room' },
    { src: room2, title: 'Double Sharing Comfort', category: 'Sharing Room' },
    { src: room3, title: 'Well-ventilated Layout', category: 'Single Room' },
    { src: room4, title: 'Clean & Spaced Interior', category: 'Common Space' },
  ];

  return (
    <section id="gallery" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-gold font-bold uppercase tracking-widest text-sm mb-2">Our Space</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-navy">
            PG Room Gallery
          </h2>
          <div className="w-16 h-1 bg-gold mx-auto mt-4 rounded-full" />
          <p className="text-slate-500 mt-4">
            Take a look inside Solanki PG Room. We maintain neatness, order, and high-quality utility standards for all our living spaces.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {images.map((img, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative rounded-2xl overflow-hidden shadow-lg border border-slate-100 bg-white aspect-square group cursor-pointer"
            >
              {/* Image */}
              <img
                src={img.src}
                alt={img.title}
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
              />

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-navy/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <div className="bg-gold/10 p-2.5 rounded-full w-fit mb-3 text-gold">
                  <Maximize2 size={20} />
                </div>
                <span className="text-xs text-gold font-bold uppercase tracking-wider">
                  {img.category}
                </span>
                <h4 className="text-white text-lg font-bold font-heading mt-1">
                  {img.title}
                </h4>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
