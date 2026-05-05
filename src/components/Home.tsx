import { useEffect, useState } from 'react';
import { Page } from '../types';
import { motion } from 'motion/react';
import { Building2, Home as HomeIcon, Layout, Settings, Ruler, Users, Star, ArrowRight, ShieldCheck } from 'lucide-react';

interface HomeProps {
  setCurrentPage: (page: Page) => void;
}

export default function Home({ setCurrentPage }: HomeProps) {
  const [counts, setCounts] = useState({ projects: 0, rating: 0, reviews: 0, years: 0 });

  useEffect(() => {
    const duration = 2000; // 2 seconds
    const target = { projects: 200, rating: 4.9, reviews: 36, years: 10 };
    const steps = 60;
    const interval = duration / steps;
    
    let currentStep = 0;
    const timer = setInterval(() => {
      currentStep++;
      setCounts({
        projects: Math.floor((target.projects / steps) * currentStep),
        rating: Number(((target.rating / steps) * currentStep).toFixed(1)),
        reviews: Math.floor((target.reviews / steps) * currentStep),
        years: Math.floor((target.years / steps) * currentStep)
      });
      if (currentStep >= steps) clearInterval(timer);
    }, interval);

    return () => clearInterval(timer);
  }, []);

  const services = [
    { icon: <Ruler className="text-accent" />, title: 'Architectural Design', desc: 'Custom blueprints and 3D visualizations for your dream structure.' },
    { icon: <HomeIcon className="text-accent" />, title: 'Residential Construction', desc: 'Quality duplexes, bungalows, and storey buildings built to last.' },
    { icon: <Building2 className="text-accent" />, title: 'Commercial Buildings', desc: 'Functional warehouses, offices, and shopping plazas for your business.' },
    { icon: <Layout className="text-accent" />, title: 'Renovation', desc: 'Breathe new life into existing spaces with our expert remodeling.' },
    { icon: <Settings className="text-accent" />, title: 'Structural Engineering', desc: 'Precision engineering and load analysis for maximum safety.' },
    { icon: <ShieldCheck className="text-accent" />, title: 'Project Management', desc: 'Seamless execution from planning to final handover.' }
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-[420px] flex items-center justify-start text-white">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=2000" 
            alt="Construction background" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-primary-dark/85"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-10">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-[56px] font-black mb-4 font-heading max-w-[600px] leading-[1.1]"
          >
            Building Excellence, One Wall at a Time
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl mb-8 text-white/90 max-w-[500px]"
          >
            Trusted Architectural Design & Construction in Benin City, Edo State. We turn your vision into structural reality.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col md:flex-row gap-4"
          >
            <button 
              onClick={() => setCurrentPage('projects')}
              className="bg-accent text-white px-8 py-3 rounded font-bold uppercase tracking-wider hover:bg-accent/90 transition-all text-sm"
            >
              Explore Our Work
            </button>
            <button 
              className="border-2 border-white text-white px-8 py-2.5 rounded font-bold uppercase tracking-wider hover:bg-white hover:text-primary-dark transition-all text-sm"
            >
              Call Now: 0816 293 0106
            </button>
          </motion.div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-primary-dark text-white border-t border-white/10">
        <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 h-20">
          <div className="flex flex-col items-center justify-center border-r border-white/10 last:border-r-0">
            <p className="text-2xl font-black text-accent">{counts.projects}+</p>
            <p className="text-[11px] uppercase tracking-[1px] opacity-70 font-semibold">Projects Completed</p>
          </div>
          <div className="flex flex-col items-center justify-center border-r border-white/10 last:border-r-0">
            <p className="text-2xl font-black text-accent">{counts.rating} ★</p>
            <p className="text-[11px] uppercase tracking-[1px] opacity-70 font-semibold">Google Rating</p>
          </div>
          <div className="flex flex-col items-center justify-center border-r border-white/10 last:border-r-0">
            <p className="text-2xl font-black text-accent">{counts.reviews}</p>
            <p className="text-[11px] uppercase tracking-[1px] opacity-70 font-semibold">Verified Reviews</p>
          </div>
          <div className="flex flex-col items-center justify-center border-r border-white/10 last:border-r-0">
            <p className="text-2xl font-black text-accent">{counts.years}+</p>
            <p className="text-[11px] uppercase tracking-[1px] opacity-70 font-semibold">Years Experience</p>
          </div>
        </div>
      </section>

      {/* About Snapshot */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 lg:flex items-center gap-16">
          <div className="lg:w-1/2 mb-12 lg:mb-0">
            <h2 className="text-accent uppercase tracking-widest font-bold mb-4">Who We Are</h2>
            <h3 className="text-3xl md:text-4xl font-bold mb-6 font-heading">Benin City's Premier Architectural & Construction Firm</h3>
            <p className="text-gray-600 mb-8 leading-relaxed text-lg">
              Solidwall Construction LTD is more than just a building company; we are partners in your vision. Based in the heart of Edo State, we've spent over a decade delivering high-quality residential and commercial structures that stand the test of time.
            </p>
            <button 
              onClick={() => setCurrentPage('about')}
              className="flex items-center text-accent font-bold group"
            >
              READ MORE ABOUT US <ArrowRight className="ml-2 group-hover:translate-x-2 transition-transform" />
            </button>
          </div>
          <div className="lg:w-1/2 relative">
            <img 
              src="https://images.unsplash.com/photo-1503387762-592be5a52680?auto=format&fit=crop&q=80&w=800" 
              alt="Quality Construction" 
              className="rounded-lg shadow-2xl"
            />
            <div className="absolute -bottom-6 -left-6 bg-primary-dark p-8 hidden md:block border-l-4 border-accent">
              <p className="text-white text-3xl font-bold italic">"Quality above all."</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 bg-light-bg">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="section-title-flair">Our Core Services</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <div key={index} className="theme-card">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4 text-accent">
                  {service.icon}
                </div>
                <h4 className="text-lg font-bold mb-2 text-primary-dark leading-tight">{service.title}</h4>
                <p className="text-gray-500 text-sm mb-6 leading-relaxed">{service.desc}</p>
                <button 
                  onClick={() => setCurrentPage('services')}
                  className="text-accent font-bold flex items-center text-xs uppercase tracking-wider group"
                >
                  Learn More <ArrowRight size={14} className="ml-1 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-accent uppercase tracking-widest font-bold mb-4">Portfolio</h2>
              <h3 className="text-3xl md:text-4xl font-bold font-heading">Recent Excellence</h3>
            </div>
            <button onClick={() => setCurrentPage('projects')} className="hidden md:block bg-primary-dark text-white px-6 py-3 rounded hover:bg-primary-dark/90 transition-all">
              View All Projects
            </button>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { img: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800', title: 'Luxury 4-Bedroom Duplex', loc: 'GRA, Benin City' },
              { img: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800', title: 'Modern Office Plaza', loc: 'Ikpoba Hill, Benin' },
              { img: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=800', title: 'Classic Storey Villa', loc: 'Ugbowo, Benin City' }
            ].map((p, i) => (
              <div key={i} className="group relative overflow-hidden rounded-lg cursor-pointer h-[400px]">
                <img src={p.img} alt={p.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-dark to-transparent opacity-0 group-hover:opacity-90 transition-opacity flex flex-col justify-end p-8">
                  <p className="text-accent font-bold mb-1">{p.loc}</p>
                  <h4 className="text-white text-2xl font-bold mb-4">{p.title}</h4>
                  <button onClick={() => setCurrentPage('projects')} className="bg-accent text-white w-fit px-4 py-2 rounded text-sm font-semibold">View Details</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Snapshot */}
      <section className="py-20 bg-light-bg">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-accent text-center uppercase tracking-widest font-bold mb-4">Reviews</h2>
          <h3 className="text-3xl md:text-4xl text-center font-bold mb-12 font-heading">What Our Clients Say</h3>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: 'Engr. Osasere Ighodaro', city: 'Benin City', text: 'Solidwall Construction delivered our factory plaza exactly as promised. Their attention to structural integrity is unmatched in Edo State.' },
              { name: 'Dr. (Mrs) Akpan', city: 'GRA Benin', text: 'The architectural design they created for my duplex was breathtaking. Professional, timely, and very transparent with costs.' },
              { name: 'Chief Segun Adebayo', city: 'Lagos/Benin', text: 'I am based in Lagos but wanted to build in Benin. Solidwall handled everything remotely with daily photo updates. Highly recommended!' }
            ].map((t, i) => (
              <div key={i} className="bg-white p-8 rounded-lg shadow-sm border-t-4 border-accent">
                <div className="flex text-yellow-400 mb-4">
                  {[...Array(5)].map((_, idx) => <Star key={idx} size={16} fill="currentColor" />)}
                </div>
                <p className="text-gray-600 italic mb-6">"{t.text}"</p>
                <div>
                  <p className="font-bold text-lg">{t.name}</p>
                  <p className="text-gray-400 text-sm">{t.city}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 bg-primary-dark text-white text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold mb-8 font-heading">Ready to Build Your Dream? Let's Talk.</h2>
          <button 
            onClick={() => setCurrentPage('contact')}
            className="bg-accent text-white px-10 py-4 rounded-md text-xl font-bold hover:scale-105 transition-transform"
          >
            Contact Our Expert Team
          </button>
        </div>
      </section>
    </div>
  );
}
