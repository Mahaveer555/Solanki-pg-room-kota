import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Award, Users, BookOpen } from 'lucide-react';
import buildingImg from '../assets/building.jpg';
import room4 from '../assets/room4.jpg';

const About = () => {
  const points = [
    'Safety & Security first with CCTV monitoring',
    'Quiet environment for exam preparations',
    'Easy walking distance to coaching centers',
    'Budget-friendly rent with no hidden charges',
  ];

  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-16 lg:gap-8 items-center">
          {/* Left Column: Text Content */}
          <div className="lg:col-span-7 flex flex-col space-y-6 lg:pr-8">
            <p className="text-gold font-bold uppercase tracking-widest text-sm">Who We Are</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-navy leading-tight">
              About Solanki PG Room
            </h2>
            <div className="w-16 h-1 bg-gold rounded-full" />

            <p className="text-lg text-slate-600 leading-relaxed pt-2">
              Solanki PG Room is designed for students and working professionals who want a safe, clean, and comfortable place to stay in Kota. Our primary focus is to provide a peaceful living environment that fosters academic and personal growth, complete with all necessary utilities and budget-friendly pricing.
            </p>

            <p className="text-slate-500 leading-relaxed">
              Preparing for JEE, NEET, or starting a career is stressful enough. We ensure that your accommodation is the least of your worries. With helpful owners and a friendly atmosphere, we make you feel at home.
            </p>

            {/* Bullets List */}
            <div className="grid sm:grid-cols-2 gap-4 pt-4">
              {points.map((point) => (
                <div key={point} className="flex items-start space-x-2.5">
                  <CheckCircle2 className="text-gold flex-shrink-0 mt-0.5" size={18} />
                  <span className="text-sm text-slate-700 font-medium">{point}</span>
                </div>
              ))}
            </div>

            {/* Quick Stat Badges */}
            <div className="grid grid-cols-3 gap-4 pt-8 border-t border-slate-100">
              <div className="text-center p-4 bg-slate-50 rounded-2xl">
                <p className="text-2xl sm:text-3xl font-bold text-navy font-heading">100%</p>
                <p className="text-[10px] sm:text-xs text-slate-500 uppercase tracking-wider font-semibold mt-1">Safe Stay</p>
              </div>
              <div className="text-center p-4 bg-slate-50 rounded-2xl">
                <p className="text-2xl sm:text-3xl font-bold text-navy font-heading">50+</p>
                <p className="text-[10px] sm:text-xs text-slate-500 uppercase tracking-wider font-semibold mt-1">Happy Students</p>
              </div>
              <div className="text-center p-4 bg-slate-50 rounded-2xl">
                <p className="text-2xl sm:text-3xl font-bold text-navy font-heading">Vigyan Nagar</p>
                <p className="text-[10px] sm:text-xs text-slate-500 uppercase tracking-wider font-semibold mt-1">Prime Location</p>
              </div>
            </div>
          </div>

          {/* Right Column: Overlapping Images Layout */}
          <div className="lg:col-span-5 relative mt-8 lg:mt-0 flex justify-center">
            {/* Background elements */}
            <div className="absolute -left-6 -bottom-6 w-48 h-48 bg-gold/5 rounded-full blur-2xl -z-10" />

            <div className="relative w-full max-w-[400px]">
              {/* Primary Image: Building */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="rounded-3xl overflow-hidden shadow-xl border-4 border-white aspect-[3/4] w-[85%] ml-auto"
              >
                <img
                  src={buildingImg}
                  alt="Solanki PG Building"
                  className="w-full h-full object-cover"
                />
              </motion.div>

              {/* Overlapping Image: Room */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="absolute -bottom-6 left-0 rounded-2xl overflow-hidden shadow-2xl border-4 border-white w-[55%] aspect-square"
              >
                <img
                  src={room4}
                  alt="Solanki PG Interior Room"
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
