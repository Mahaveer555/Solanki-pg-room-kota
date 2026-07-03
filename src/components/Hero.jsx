import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Sparkles, Users, Wallet, ArrowRight } from 'lucide-react';
import buildingImage from '../assets/building.jpg';

const Hero = () => {
  const stats = [
    { icon: <Shield className="text-gold" size={24} />, title: 'Safe Stay', desc: 'CCTV & Secure Area' },
    { icon: <Sparkles className="text-gold" size={24} />, title: 'Clean Rooms', desc: 'Daily Housekeeping' },
    { icon: <Users className="text-gold" size={24} />, title: 'Student Friendly', desc: 'Peaceful Study Zone' },
    { icon: <Wallet className="text-gold" size={24} />, title: 'Affordable Rent', desc: 'Best Value in Kota' },
  ];

  return (
    <section id="home" className="relative bg-white pt-24 pb-16 lg:pt-32 lg:pb-24 overflow-hidden">
      {/* Decorative background shape */}
      <div className="absolute right-0 top-0 w-1/2 h-full bg-slate-50 rounded-l-[100px] -z-10 hidden lg:block" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left Column: Text & Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="flex flex-col space-y-6"
          >
            <div className="inline-flex items-center space-x-2 bg-gold-light/40 border border-gold/20 text-gold-dark px-4 py-1.5 rounded-full text-sm font-semibold tracking-wide w-fit">
              <Sparkles size={16} />
              <span>Trusted PG Rooms in Kota</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-heading text-navy leading-tight">
              Comfortable PG Rooms Built for <span className="text-gold">Students</span> & Professionals
            </h1>

            <p className="text-lg text-slate-600 leading-relaxed max-w-xl">
              Solanki PG Room offers clean rooms, peaceful environment, essential facilities, and safe accommodation in Kota. Ideally designed for focused study and comfortable living.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <a
                href="#rooms"
                className="bg-navy hover:bg-navy-light text-white px-8 py-3.5 rounded-full font-semibold flex items-center space-x-2 transition-all duration-200 hover:-translate-y-0.5 shadow-lg shadow-slate-900/10"
              >
                <span>View Rooms</span>
                <ArrowRight size={18} />
              </a>
              <a
                href="#contact"
                className="bg-white hover:bg-slate-50 text-navy border-2 border-slate-200 hover:border-slate-300 px-8 py-3.5 rounded-full font-semibold transition-all duration-200 hover:-translate-y-0.5"
              >
                Contact Us
              </a>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-8 border-t border-slate-100">
              {stats.map((stat, index) => (
                <div key={index} className="flex flex-col space-y-1">
                  <div className="bg-slate-50 p-2 rounded-lg w-fit mb-1">
                    {stat.icon}
                  </div>
                  <span className="font-bold text-navy text-sm sm:text-base">{stat.title}</span>
                  <span className="text-slate-500 text-xs">{stat.desc}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Hero Image Layout */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
            className="relative"
          >
            {/* Background Accent Grid */}
            <div className="absolute -left-4 -top-4 w-24 h-24 bg-gold/10 rounded-2xl -z-10" />
            <div className="absolute -right-4 -bottom-4 w-32 h-32 bg-navy/5 rounded-2xl -z-10" />

            {/* Image Container with Elegant Borders */}
            <div className="rounded-3xl overflow-hidden shadow-2xl border-[6px] border-white ring-1 ring-slate-100 aspect-[4/3] sm:aspect-[16/10] lg:aspect-square">
              <img
                src={buildingImage}
                alt="Solanki PG Room building exterior"
                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
              />
            </div>

            {/* Float badge */}
            <div className="absolute top-6 right-6 bg-white/95 backdrop-blur shadow-lg border border-slate-100 rounded-2xl p-4 flex items-center space-x-3 max-w-[200px]">
              <div className="bg-gold-light/50 p-2.5 rounded-xl text-gold-dark">
                <Shield size={22} />
              </div>
              <div>
                <p className="text-xs text-slate-500">Security Check</p>
                <p className="text-sm font-bold text-navy">24/7 CCTV Safe</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
