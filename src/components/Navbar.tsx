import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Page } from '../types';

interface NavbarProps {
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
}

export default function Navbar({ currentPage, setCurrentPage }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks: { name: string; id: Page }[] = [
    { name: 'Home', id: 'home' },
    { name: 'About', id: 'about' },
    { name: 'Services', id: 'services' },
    { name: 'Projects', id: 'projects' },
    { name: 'Testimonials', id: 'testimonials' },
    { name: 'Blog', id: 'blog' },
    { name: 'Contact', id: 'contact' },
  ];

  const handleNavClick = (id: Page) => {
    setCurrentPage(id);
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 top-8 ${scrolled ? 'bg-primary-dark/95 backdrop-blur-sm h-16' : 'bg-white h-20 shadow-[0_4px_20px_rgba(0,0,0,0.05)]'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-full">
        <div className="flex justify-between items-center h-full">
          <div className="flex-shrink-0 flex items-center cursor-pointer" onClick={() => handleNavClick('home')}>
            <span className={`text-2xl font-heading font-black tracking-tighter ${scrolled ? 'text-white' : 'text-primary-dark'}`}>
              SOLID<span className="text-accent">WALL</span>
            </span>
          </div>

          <div className="hidden md:flex items-center space-x-8 h-full">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`text-[13px] font-bold uppercase transition-colors hover:text-accent relative h-full flex items-center ${
                  currentPage === link.id 
                    ? 'text-accent after:content-[""] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-accent' 
                    : (scrolled ? 'text-white' : 'text-primary-dark')
                }`}
              >
                {link.name}
              </button>
            ))}
            <button
              onClick={() => handleNavClick('contact')}
              className="btn-gold"
            >
              Get Free Quote
            </button>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className={scrolled ? 'text-white' : 'text-primary-dark'}>
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden absolute top-full left-0 w-full bg-primary-dark transition-all duration-300 ${isOpen ? 'max-h-screen border-t border-gray-700' : 'max-h-0 overflow-hidden'}`}>
        <div className="px-4 py-6 space-y-4">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNavClick(link.id)}
              className={`block w-full text-left text-lg font-medium ${currentPage === link.id ? 'text-accent' : 'text-white'}`}
            >
              {link.name}
            </button>
          ))}
          <button
            onClick={() => handleNavClick('contact')}
            className="w-full bg-accent text-white py-3 rounded-md font-semibold"
          >
            Get Free Quote
          </button>
        </div>
      </div>
    </nav>
  );
}
