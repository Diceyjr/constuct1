import { Page } from '../types';

interface FooterProps {
  setCurrentPage: (page: Page) => void;
}

export default function Footer({ setCurrentPage }: FooterProps) {
  const handleNavClick = (id: Page) => {
    setCurrentPage(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-primary-dark text-white pt-20 pb-10 border-t border-white/5 font-sans">
      <div className="max-w-7xl mx-auto px-4 md:px-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 text-left">
        <div className="col-span-1">
          <div className="flex items-center mb-6">
            <span className="text-2xl font-heading font-black tracking-tighter">
              SOLID<span className="text-accent">WALL</span>
            </span>
          </div>
          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            Benin City's premier architectural and construction firm. Building modern, sustainable, and high-quality structures since 2014.
          </p>
        </div>

        <div>
          <h4 className="text-[13px] font-black uppercase tracking-widest mb-8 text-accent">Quick Links</h4>
          <ul className="space-y-4 text-sm font-medium text-gray-400">
            {['home', 'about', 'services', 'projects', 'blog', 'contact'].map((page) => (
              <li key={page}>
                <button 
                  onClick={() => handleNavClick(page as Page)}
                  className="hover:text-white transition-colors capitalize flex items-center group cursor-pointer"
                >
                  {page}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div>
           <h4 className="text-[13px] font-black uppercase tracking-widest mb-8 text-accent">Expertise</h4>
           <ul className="space-y-4 text-sm font-medium text-gray-400">
            <li>Architectural Design</li>
            <li>Main Construction</li>
            <li>Project Management</li>
            <li>Interior Design</li>
          </ul>
        </div>

        <div>
          <h4 className="text-[13px] font-black uppercase tracking-widest mb-8 text-accent">Contact</h4>
          <ul className="space-y-4 text-sm font-medium text-gray-400">
            <li>237A Ugbowo Lagos Rd, Benin City</li>
            <li>0816 293 0106</li>
            <li>info@solidwall.com.ng</li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-10 mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[11px] font-bold uppercase tracking-widest text-gray-500">
        <p>© {new Date().getFullYear()} SOLIDWALL CONSTRUCTION LTD. ALL RIGHTS RESERVED.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-white transition-colors">Privacy</a>
          <a href="#" className="hover:text-white transition-colors">Terms</a>
        </div>
      </div>
    </footer>
  );
}
