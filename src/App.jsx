import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Rooms from './components/Rooms';
import Facilities from './components/Facilities';
import About from './components/About';
import Gallery from './components/Gallery';
import CTA from './components/CTA';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { MessageCircle } from 'lucide-react';

function App() {
  // Intersection Observer for scroll animation fades (in index.css)
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.1,
    };

    const handleIntersection = (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target); // Stop observing after anim triggers
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersection, observerOptions);

    // Apply observation on sections we want to animate
    const animSections = document.querySelectorAll('section');
    animSections.forEach((section) => {
      // Don't apply default fade to hero to avoid flash on load
      if (section.id !== 'home') {
        section.classList.add('fade-in-section');
        observer.observe(section);
      }
    });

    return () => {
      animSections.forEach((section) => observer.unobserve(section));
    };
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Sticky Navigation Header */}
      <Navbar />

      {/* Main Page Layout */}
      <main className="flex-grow">
        {/* Hero Landing */}
        <Hero />

        {/* Property Selection Rooms */}
        <Rooms />

        {/* Amenities Facilities */}
        <Facilities />

        {/* Detailed About */}
        <About />

        {/* Photo Gallery Grid */}
        <Gallery />

        {/* Dynamic CTA Booking Banner */}
        <CTA />

        {/* Contact Form, Info, Map */}
        <Contact />
      </main>

      {/* Footer Info & Links */}
      <Footer />

      {/* Floating WhatsApp Action Button */}
      <a
        href="https://wa.me/917568982194?text=Hello%20Solanki%20PG%20Room,%20I'm%20interested%20in%20room%20availability.%20Please%20share%20details."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-green-600 hover:bg-green-700 text-white p-4 rounded-full shadow-2xl hover:shadow-green-500/30 transition-all duration-300 hover:-translate-y-1 group flex items-center justify-center"
        aria-label="Contact WhatsApp"
      >
        <span className="absolute inset-0 rounded-full bg-green-600 animate-ping opacity-25 group-hover:opacity-0 transition-opacity" />
        <MessageCircle size={28} className="relative z-10" />
      </a>
    </div>
  );
}

export default App;
