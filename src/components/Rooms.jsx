import React from 'react';
import { motion } from 'framer-motion';
import { Check, MessageSquare, ArrowUpRight } from 'lucide-react';
import room1 from '../assets/room1.jpg';
import room2 from '../assets/room2.jpg';
import room3 from '../assets/room3.jpg';

const Rooms = () => {
  const roomCards = [
    {
      title: 'Single Room',
      tag: 'Student PG',
      desc: 'Comfortable single room with basic facilities, peaceful study environment, and safe stay.',
      image: room1,
      bullets: [
        'Private Study Space',
        'Bed & Mattress Included',
        'Study Table & Chair',
        'Spacious Closet',
        'Excellent Ventilation',
      ],
      whatsappMsg: "Hello Solanki PG Room, I'm interested in booking a Single Room. Please share rent and availability details.",
    },
    {
      title: 'Double Sharing Room',
      tag: 'Affordable Stay',
      desc: 'Budget-friendly sharing room for students and working professionals looking for a collaborative stay.',
      image: room2,
      bullets: [
        'Shared Workspace',
        'Two Separate Beds',
        'Individual Closets',
        'Regular Cleaning',
        'Friendly Roommates',
      ],
      whatsappMsg: "Hello Solanki PG Room, I'm interested in booking a Double Sharing Room. Please share rent and availability details.",
    },
    {
      title: 'PG Room in Kota',
      tag: 'Available',
      desc: 'Clean and well-maintained rooms with essential facilities near local areas and coaching institutes of Kota.',
      image: room3,
      bullets: [
        'Close to Coaching Centers',
        'Peaceful Study Area',
        'RO Drinking Water',
        '24/7 Power & Water Supply',
        'High Security Locality',
      ],
      whatsappMsg: "Hello Solanki PG Room, I'm interested in booking a PG Room in Kota. Please share details and address.",
    },
  ];

  return (
    <section id="rooms" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-gold font-bold uppercase tracking-widest text-sm mb-2">Our Accommodations</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-navy">
            Choose Your Room
          </h2>
          <div className="w-16 h-1 bg-gold mx-auto mt-4 rounded-full" />
          <p className="text-slate-500 mt-4">
            We provide clean, spacious, and student-focused rooms in Kota tailored to your budget and study requirements.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {roomCards.map((room, index) => (
            <motion.div
              key={room.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-xl shadow-slate-100 hover:shadow-2xl hover:shadow-slate-200/80 transition-all duration-300 flex flex-col group"
            >
              {/* Card Image */}
              <div className="relative overflow-hidden aspect-[4/3]">
                <img
                  src={room.image}
                  alt={room.title}
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-navy text-white px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider shadow-md">
                    {room.tag}
                  </span>
                </div>
              </div>

              {/* Card Content */}
              <div className="p-6 sm:p-8 flex flex-col flex-grow">
                <h3 className="text-2xl font-bold text-navy mb-2 flex items-center justify-between">
                  <span>{room.title}</span>
                  <a
                    href={`https://wa.me/917568982194?text=${encodeURIComponent(room.whatsappMsg)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-400 group-hover:text-gold transition-colors"
                  >
                    <ArrowUpRight size={20} />
                  </a>
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-6">
                  {room.desc}
                </p>

                {/* Bullets */}
                <div className="space-y-2.5 mb-8 border-t border-slate-50 pt-6">
                  {room.bullets.map((bullet) => (
                    <div key={bullet} className="flex items-center space-x-2 text-slate-700 text-sm">
                      <span className="bg-gold-light/40 text-gold-dark p-0.5 rounded-full">
                        <Check size={12} strokeWidth={3} />
                      </span>
                      <span>{bullet}</span>
                    </div>
                  ))}
                </div>

                {/* Actions */}
                <div className="mt-auto">
                  <a
                    href={`https://wa.me/917568982194?text=${encodeURIComponent(room.whatsappMsg)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full bg-slate-50 hover:bg-gold hover:text-white text-navy font-semibold py-3 px-4 rounded-xl flex items-center justify-center space-x-2 border border-slate-100 hover:border-transparent transition-all duration-300"
                  >
                    <MessageSquare size={16} />
                    <span>Inquire / Book Now</span>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Rooms;
