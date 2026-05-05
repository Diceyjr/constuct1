import { Building2, Home as HomeIcon, Layout, Settings, Ruler, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { Page } from '../types';

interface ServicesProps {
  setCurrentPage: (page: Page) => void;
}

export default function Services({ setCurrentPage }: ServicesProps) {
  const serviceList = [
    {
      id: 'architectural',
      icon: <Ruler size={48} />,
      title: 'Architectural Design',
      desc: 'Our design process begins with your vision. We create detailed 2D blueprints and 3D realistic visualizations that allow you to walk through your building before a single block is laid.',
      bullets: ['Custom Residential Design', 'Commercial Space Planning', '3D Walkthrough Rendering', 'Statutory Approval Drawings'],
      img: 'https://images.unsplash.com/photo-1503387762-592be5a52680?auto=format&fit=crop&q=80&w=800'
    },
    {
      id: 'residential',
      icon: <HomeIcon size={48} />,
      title: 'Residential Construction',
      desc: 'Building a home in Nigeria shouldn\'t be stressful. We handle everything from foundation to finishes for bungalows, luxury duplexes, and multi-unit storey buildings.',
      bullets: ['Turn-key Construction', 'Supervision & Labor Mgmt', 'Quality Material Sourcing', 'Foundation to Finish'],
      img: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=800'
    },
    {
      id: 'commercial',
      icon: <Building2 size={48} />,
      title: 'Commercial Buildings',
      desc: 'We construct durable and functional spaces for business. From complex office plazas to massive warehouses and educational facilities across Edo State.',
      bullets: ['Office Plaza Construction', 'Warehouse Design & Build', 'Industrial Facilities', 'Institutional Structures'],
      img: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800'
    },
    {
      id: 'renovation',
      icon: <Layout size={48} />,
      title: 'Renovation & Remodelling',
      desc: 'Update your existing property to modern standards. We specialize in structural extensions, interior upgrades, and complete exterior transformations.',
      bullets: ['Complete Property Overhaul', 'Kitchen & Bath Remodelling', 'Structural Extensions', 'Fascia & Roofing Upgrades'],
      img: 'https://images.unsplash.com/photo-1505798577917-a65157d3320a?auto=format&fit=crop&q=80&w=800'
    },
    {
      id: 'structural',
      icon: <Settings size={48} />,
      title: 'Structural Engineering',
      desc: 'Safety is non-negotiable. Our engineers perform rigorous load analysis and design reinforced concrete or steel structures that ensure maximum safety.',
      bullets: ['Foundation System Design', 'Reinforced Concrete Detail', 'Steel Structural Design', 'Integrity Assessments'],
      img: 'https://images.unsplash.com/photo-1518005020455-ea30f69d3004?auto=format&fit=crop&q=80&w=800'
    },
    {
      id: 'project-mgmt',
      icon: <ShieldCheck size={48} />,
      title: 'Project Management',
      desc: 'We manage your budget and timeline with military precision. Our managers ensure every artisan and supplier works in harmony to deliver on schedule.',
      bullets: ['Cost Estimation & Budgeting', 'Artisan Supervision', 'Timeline Planning', 'Quality Control Audits'],
      img: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&q=80&w=800'
    }
  ];

  return (
    <div>
      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-primary-dark">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=2000" 
            alt="Hero background" 
            className="w-full h-full object-cover opacity-30"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 font-heading">Our Services</h1>
          <p className="text-gray-300 max-w-2xl mx-auto">From professional architectural drawings to full-scale construction, we offer a comprehensive range of building solutions tailored for the Nigerian environment.</p>
        </div>
      </section>

      {/* Services List */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 space-y-24">
          {serviceList.map((s, i) => (
            <div key={s.id} className={`flex flex-col ${i % 2 !== 0 ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-16`}>
              <div className="lg:w-1/2">
                <div className="text-accent mb-6">{s.icon}</div>
                <h3 className="text-3xl font-bold font-heading mb-6">{s.title}</h3>
                <p className="text-gray-600 text-lg mb-8 leading-relaxed">{s.desc}</p>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
                  {s.bullets.map((bullet, idx) => (
                    <li key={idx} className="flex items-center text-gray-700 font-medium">
                      <CheckCircle2 size={18} className="text-accent mr-2 flex-shrink-0" /> {bullet}
                    </li>
                  ))}
                </ul>
                <button 
                  onClick={() => setCurrentPage('contact')}
                  className="bg-primary-dark text-white px-8 py-3 rounded font-bold hover:bg-accent transition-colors"
                >
                  Request This Service
                </button>
              </div>
              <div className="lg:w-1/2 w-full">
                <img src={s.img} alt={s.title} className="rounded-xl shadow-xl w-full h-[400px] object-cover" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-light-bg">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-accent text-center font-bold uppercase tracking-widest mb-4">How We Work</h2>
          <h3 className="text-3xl md:text-4xl text-center font-bold font-heading mb-16">Our Proven Construction Process</h3>
          
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute top-1/2 left-0 w-full h-1 bg-gray-200 -translate-y-1/2 hidden lg:block"></div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
              {[
                { step: '01', title: 'Consultation', desc: 'We discuss your needs, budget, and project site in detail.' },
                { step: '02', title: 'Design', desc: 'Our architects create blueprints and 3D visual concepts.' },
                { step: '03', title: 'Approval', desc: 'We assist with obtaining necessary building permits in Edo State.' },
                { step: '04', title: 'Construction', desc: 'Our site teams begin work under professional supervision.' },
                { step: '05', title: 'Handover', desc: 'Final cleaning, inspection, and key presentation to the client.' }
              ].map((p, i) => (
                <div key={i} className="relative z-10 bg-white p-8 rounded-lg shadow-md text-center border-b-4 border-accent">
                  <div className="w-12 h-12 bg-accent text-white font-bold rounded-full flex items-center justify-center mx-auto mb-6 text-xl">{p.step}</div>
                  <h4 className="text-xl font-bold mb-3">{p.title}</h4>
                  <p className="text-gray-500 text-sm">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
