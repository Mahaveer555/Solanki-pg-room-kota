import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, MessageCircle } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        isScrolled || setIsScrolled(true);
      } else {
        !isScrolled || setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isScrolled]);

  const navItems = [
    { label: 'Home', href: '#home' },
    { label: 'Rooms', href: '#rooms' },
    { label: 'Facilities', href: '#facilities' },
    { label: 'About', href: '#about' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-md py-4'
          : 'bg-white/80 backdrop-blur-sm shadow-sm py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <a href="#home" className="flex items-center space-x-2">
            <span className="text-xl sm:text-2xl font-bold font-heading text-navy tracking-tight">
              Solanki <span className="text-gold">PG Room</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-slate-700 hover:text-gold font-medium transition-colors duration-200"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Contact Buttons (Desktop) */}
          <div className="hidden md:flex items-center space-x-4">
            <a
              href="tel:+917568982194"
              className="flex items-center space-x-1.5 text-slate-700 hover:text-gold font-semibold transition-colors duration-200"
            >
              <Phone size={18} />
              <span>+91 75689 82194</span>
            </a>
            <a
              href="https://wa.me/917568982194?text=Hello%20Solanki%20PG%20Room,%20I'm%20interested%20in%20room%20availability.%20Please%20share%20details."
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-full font-medium flex items-center space-x-1.5 shadow-md shadow-green-200 transition-all duration-200 hover:-translate-y-0.5"
            >
              <MessageCircle size={18} />
              <span>WhatsApp</span>
            </a>
          </div>

          {/* Hamburger Menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-navy hover:text-gold p-1 focus:outline-none"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      <div
        className={`md:hidden absolute top-full left-0 w-full bg-white border-t border-slate-100 shadow-xl transition-all duration-300 ease-in-out ${
          isOpen ? 'opacity-100 translate-y-0 visible' : 'opacity-0 -translate-y-2 invisible'
        }`}
      >
        <div className="px-4 pt-3 pb-6 space-y-3">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2 text-slate-700 hover:text-gold font-medium rounded-lg hover:bg-slate-50 transition-colors"
            >
              {item.label}
            </a>
          ))}
          <div className="pt-4 border-t border-slate-100 flex flex-col space-y-3 px-3">
            <a
              href="tel:+917568982194"
              className="flex items-center space-x-2 text-slate-700 hover:text-gold font-semibold py-2"
            >
              <Phone size={18} />
              <span>+91 75689 82194</span>
            </a>
            <a
              href="https://wa.me/917568982194?text=Hello%20Solanki%20PG%20Room,%20I'm%20interested%20in%20room%20availability.%20Please%20share%20details."
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-600 hover:bg-green-700 text-white px-4 py-2.5 rounded-full font-medium flex items-center justify-center space-x-2 shadow-md transition-all"
            >
              <MessageCircle size={18} />
              <span>WhatsApp Us</span>
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
