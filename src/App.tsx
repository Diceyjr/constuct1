/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Page } from './types';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './components/Home';
import About from './components/About';
import Services from './components/Services';
import Projects from './components/Projects';
import Testimonials from './components/Testimonials';
import Blog from './components/Blog';
import Contact from './components/Contact';
import WhatsApp from './components/WhatsApp';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');

  const renderPage = () => {
    switch (currentPage) {
      case 'home': return <Home setCurrentPage={setCurrentPage} />;
      case 'about': return <About />;
      case 'services': return <Services setCurrentPage={setCurrentPage} />;
      case 'projects': return <Projects />;
      case 'testimonials': return <Testimonials />;
      case 'blog': return <Blog />;
      case 'contact': return <Contact />;
      default: return <Home setCurrentPage={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-light-bg flex flex-col">
      <div className="bg-primary-dark text-white h-8 flex justify-between items-center px-4 md:px-10 text-[11px] font-medium tracking-wider z-[60] border-b border-white/10 shrink-0">
        <div className="flex items-center gap-4">
          <span>📍 237A Ugbowo Lagos Rd, Benin City, Edo State</span>
        </div>
        <div className="hidden sm:flex items-center gap-4">
          <span>📞 0816 293 0106</span>
          <span className="hidden lg:inline">| 🕐 Mon - Sat: 9AM - 6PM</span>
          <span className="hidden lg:inline">| 4.9 ★ Rating</span>
        </div>
      </div>
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer setCurrentPage={setCurrentPage} />
      <WhatsApp />
    </div>
  );
}
