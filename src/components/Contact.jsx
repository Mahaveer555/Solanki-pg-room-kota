import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, MessageSquare, Send } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    message: '',
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, phone, message } = formData;
    
    // Construct pre-filled WhatsApp text
    const textMsg = `Hello Solanki PG Room,\n\nMy details are:\n- Name: ${name}\n- Phone: ${phone}\n- Message/Query: ${message}`;
    const encodedText = encodeURIComponent(textMsg);
    
    // Open WhatsApp link
    const waUrl = `https://wa.me/917568982194?text=${encodedText}`;
    window.open(waUrl, '_blank');
  };

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-gold font-bold uppercase tracking-widest text-sm mb-2">Get In Touch</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-navy">
            Contact Us
          </h2>
          <div className="w-16 h-1 bg-gold mx-auto mt-4 rounded-full" />
          <p className="text-slate-500 mt-4">
            Have questions about room rent, facilities, or want to schedule a visit? Fill out the form or reach out directly on WhatsApp.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-stretch">
          {/* Left: Contact Info & Form */}
          <div className="lg:col-span-6 flex flex-col space-y-8">
            {/* Contact details blocks */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 flex items-start space-x-4">
                <div className="bg-gold-light/40 text-gold-dark p-3 rounded-xl">
                  <MapPin size={22} />
                </div>
                <div>
                  <h4 className="font-bold text-navy font-heading text-lg">Address</h4>
                  <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                    C-215, Road No.1, Indira Colony, Vigyan Nagar, Kota, Rajasthan
                  </p>
                </div>
              </div>

              <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 flex items-start space-x-4">
                <div className="bg-gold-light/40 text-gold-dark p-3 rounded-xl">
                  <Phone size={22} />
                </div>
                <div>
                  <h4 className="font-bold text-navy font-heading text-lg">Call Us</h4>
                  <a
                    href="tel:+917568982194"
                    className="text-sm text-slate-600 hover:text-gold mt-1 block font-medium transition-colors"
                  >
                    +91 75689 82194
                  </a>
                </div>
              </div>
            </div>

            {/* Form Card */}
            <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-xl shadow-slate-100/50 flex-grow">
              <h3 className="text-xl font-bold text-navy font-heading mb-6">Send Message via WhatsApp</h3>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-slate-700 mb-1.5">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Enter your name"
                    className="w-full bg-slate-50 border border-slate-200 focus:border-gold rounded-xl px-4 py-3 text-sm focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-slate-700 mb-1.5">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    placeholder="Enter your phone number"
                    className="w-full bg-slate-50 border border-slate-200 focus:border-gold rounded-xl px-4 py-3 text-sm focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-slate-700 mb-1.5">
                    Your Message
                  </label>
                  <textarea
                    id="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="4"
                    placeholder="I want to know about single room rent..."
                    className="w-full bg-slate-50 border border-slate-200 focus:border-gold rounded-xl px-4 py-3 text-sm focus:outline-none transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3.5 px-4 rounded-xl flex items-center justify-center space-x-2.5 transition-all duration-200 hover:-translate-y-0.5 shadow-lg shadow-green-200"
                >
                  <MessageSquare size={18} />
                  <span>Submit to WhatsApp</span>
                </button>
              </form>
            </div>
          </div>

          {/* Right: Map Embed */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl overflow-hidden shadow-xl border border-slate-100 h-[350px] lg:h-full min-h-[400px] relative">
              <iframe
                title="Solanki PG Room Location Map"
                src="https://maps.google.com/maps?q=vigyan%20nagar%20kota&t=&z=15&ie=UTF8&iwloc=&output=embed"
                className="w-full h-full border-0 absolute inset-0"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
