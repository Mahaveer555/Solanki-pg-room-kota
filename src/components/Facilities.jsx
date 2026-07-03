import React from 'react';
import { motion } from 'framer-motion';
import { 
  Sparkles, BookOpen, ShieldCheck, Droplet, 
  Zap, ShoppingBag, Heart, IndianRupee, MessageCircle 
} from 'lucide-react';

const Facilities = () => {
  const amenities = [
    {
      icon: <Sparkles className="text-gold" size={28} />,
      title: 'Clean & Spacious Rooms',
      desc: 'Comfortable, ventilated, and airy rooms with neat bedding and regular housekeeping.',
    },
    {
      icon: <BookOpen className="text-gold" size={28} />,
      title: 'Peaceful Study Environment',
      desc: 'Noisy distractions are kept away to help students focus fully on their competitive exams.',
    },
    {
      icon: <ShieldCheck className="text-gold" size={28} />,
      title: 'Safe Location',
      desc: 'Located in a secure residential neighborhood in Vigyan Nagar, monitored and safe.',
    },
    {
      icon: <Droplet className="text-gold" size={28} />,
      title: 'Drinking Water',
      desc: 'Continuous access to clean, chilled, and pure RO drinking water for all residents.',
    },
    {
      icon: <Zap className="text-gold" size={28} />,
      title: 'Electricity & Utility',
      desc: '24/7 electricity supply with power backup support to avoid breaks in study sessions.',
    },
    {
      icon: <ShoppingBag className="text-gold" size={28} />,
      title: 'Nearby Market Access',
      desc: 'Coaching centers, stationery shops, food stalls, and pharmacies are just walking distance.',
    },
    {
      icon: <Heart className="text-gold" size={28} />,
      title: 'Student Friendly Atmosphere',
      desc: 'Warm and encouraging environment where student needs are prioritized by the owners.',
    },
    {
      icon: <IndianRupee className="text-gold" size={28} />,
      title: 'Affordable Rent',
      desc: 'Premium quality accommodation at reasonable and budget-friendly monthly charges.',
    },
    {
      icon: <MessageCircle className="text-gold" size={28} />,
      title: 'Easy Contact on WhatsApp',
      desc: 'Immediate responses from owners on WhatsApp for bookings, support, or general queries.',
    },
  ];

  return (
    <section id="facilities" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-gold font-bold uppercase tracking-widest text-sm mb-2">Our Amenities</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-navy">
            Why Students Choose Solanki PG Room
          </h2>
          <div className="w-16 h-1 bg-gold mx-auto mt-4 rounded-full" />
          <p className="text-slate-500 mt-4">
            We provide all the essential utilities and a supportive ecosystem to make you feel right at home while pursuing your academic goals in Kota.
          </p>
        </div>

        {/* Facilities Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {amenities.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              whileHover={{ y: -6, boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.05), 0 8px 10px -6px rgb(0 0 0 / 0.05)' }}
              className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-100 hover:border-gold/25 shadow-md shadow-slate-100/50 transition-all duration-300 flex flex-col space-y-4"
            >
              {/* Icon Container */}
              <div className="bg-slate-50 p-3.5 rounded-2xl w-fit flex items-center justify-center border border-slate-50">
                {item.icon}
              </div>

              {/* Title & Desc */}
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-navy font-heading">{item.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Facilities;
