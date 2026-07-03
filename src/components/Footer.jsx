import React from 'react';
import { Phone, MessageCircle, MapPin, Heart } from 'lucide-react';

const Footer = () => {
  const quickLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Rooms', href: '#rooms' },
    { label: 'Facilities', href: '#facilities' },
    { label: 'About', href: '#about' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Contact', href: '#contact' },
  ];

  const coreFacilities = [
    'Clean & Spacious Rooms',
    'Peaceful Study Environment',
    'Safe & Monitored Location',
    'RO Chilled Drinking Water',
    '24/7 Electricity & Water',
    'Walking Distance to Markets',
  ];

  return (
    <footer className="bg-navy-dark text-slate-400 pt-16 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Col 1: About Brand */}
          <div className="space-y-4">
            <h3 className="text-white text-xl font-bold font-heading">
              Solanki <span className="text-gold">PG Room</span>
            </h3>
            <p className="text-sm leading-relaxed">
              Comfortable, clean, and highly secure PG accommodation in Vigyan Nagar, Kota. Specially optimized for competitive exam aspirants (IIT JEE, NEET) looking for a home-like study environment.
            </p>
          </div>

          {/* Col 2: Quick Links */}
          <div className="space-y-4 lg:pl-6">
            <h4 className="text-white text-md font-bold uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="hover:text-gold transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Core Facilities */}
          <div className="space-y-4">
            <h4 className="text-white text-md font-bold uppercase tracking-wider">Our Amenities</h4>
            <ul className="space-y-2 text-sm">
              {coreFacilities.map((facility) => (
                <li key={facility} className="flex items-center space-x-1.5">
                  <span className="w-1.5 h-1.5 bg-gold rounded-full" />
                  <span>{facility}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact Info */}
          <div className="space-y-4">
            <h4 className="text-white text-md font-bold uppercase tracking-wider">Contact Info</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start space-x-3">
                <MapPin className="text-gold mt-0.5 flex-shrink-0" size={18} />
                <span>C-215, Road No.1, Indira Colony, Vigyan Nagar, Kota, Rajasthan</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="text-gold flex-shrink-0" size={18} />
                <a
                  href="tel:+917568982194"
                  className="hover:text-gold transition-colors"
                >
                  +91 75689 82194
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <MessageCircle className="text-gold flex-shrink-0" size={18} />
                <a
                  href="https://wa.me/917568982194"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-gold transition-colors"
                >
                  WhatsApp Support
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <hr className="border-slate-800 my-8" />

        {/* Bottom Section */}
        <div className="flex flex-col sm:flex-row items-center justify-between text-xs space-y-4 sm:space-y-0">
          <p>© 2026 Solanki PG Room. All rights reserved.</p>
          <p className="flex items-center space-x-1">
            <span>Made with</span>
            <Heart size={10} className="fill-gold text-gold" />
            <span>for students in Kota.</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
