import { useState } from 'react';
import { Project } from '../types';
import { X, MapPin, Calendar, User, Briefcase, Star } from 'lucide-react';

export default function Projects() {
  const [filter, setFilter] = useState<'All' | 'Residential' | 'Commercial' | 'Renovation' | 'Ongoing'>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const projectsData: Project[] = [
    {
      id: 1,
      title: 'Luxury 4-Bedroom Duplex',
      category: 'Residential',
      location: 'GRA, Benin City',
      image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800',
      description: 'A premium contemporary duplex featuring 4 en-suite bedrooms, a state-of-the-art kitchen, and a swimming pool. Completed with high-end Nigerian finishes.',
      client: 'Dr. Osazuwa',
      year: '2023',
      services: ['Architectural Design', 'Full Construction', 'Interior Finishes']
    },
    {
      id: 2,
      title: 'Ugbowo Shopping Plaza',
      category: 'Commercial',
      location: 'Ugbowo, Benin City',
      image: 'https://images.unsplash.com/photo-1555529733-0e670560f7e1?auto=format&fit=crop&q=80&w=800',
      description: 'A multi-storey commercial complex designed for maximum commercial visibility and pedestrian flow. Includes 24 shop units.',
      client: 'Solidwall Investment Ltd',
      year: '2022',
      services: ['Structural Engineering', 'Commercial Build', 'Project Mgmt']
    },
    {
      id: 3,
      title: 'Modern Office Headquarters',
      category: 'Commercial',
      location: 'Sapele Road, Benin City',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800',
      description: 'Headquarters for a leading financial firm, focusing on sustainable architecture and open-plan workspace design.',
      client: 'Nexo Financials',
      year: '2021',
      services: ['Architectural Design', 'Renovation', 'Commercial Build']
    },
    {
      id: 4,
      title: '3-Bedroom Bungalow Estate',
      category: 'Residential',
      location: 'Ekenwan Rd, Benin',
      image: 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&q=80&w=800',
      description: 'A development of six modern 3-bedroom bungalows, affordable yet luxurious, designed for growing families.',
      client: 'Private Developer',
      year: '2024',
      services: ['Site Layout', 'Residential Build']
    },
    {
      id: 5,
      title: 'Storey Building Remodel',
      category: 'Renovation',
      location: 'Airport Rd, Benin',
      image: 'https://images.unsplash.com/photo-1505798577917-a65157d3320a?auto=format&fit=crop&q=80&w=800',
      description: 'Transforming an outdated 1990s storey building into a modern contemporary villa with fascia upgrades and interior re-planning.',
      client: 'Engr. Agho',
      year: '2023',
      services: ['Architectural Design', 'Renovation']
    },
    {
      id: 6,
      title: 'Massive Warehouse Facility',
      category: 'Ongoing',
      location: 'Benin-Lagos Bypass',
      image: 'https://images.unsplash.com/photo-1586528116311-ad8617631bc2?auto=format&fit=crop&q=80&w=800',
      description: 'Currently under construction: A 2000sqm warehouse for a major logistics provider in Delta/Edo region.',
      client: 'Delta Logistics',
      year: 'Ongoing',
      services: ['Foundation Design', 'Ongoing Construction']
    },
    {
      id: 7,
      title: '5-Bedroom Mini Estate',
      category: 'Ongoing',
      location: 'Evbuotubu, Benin',
      image: 'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&q=80&w=800',
      description: 'Ongoing construction of three luxury 5-bedroom duplexes in a private gated community.',
      client: 'Green Acres Ltd',
      year: 'Ongoing',
      services: ['Project Management', 'Full Construction']
    },
    {
      id: 8,
      title: 'Classical 2-Storey Home',
      category: 'Residential',
      location: 'Ekosodin, Benin',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800',
      description: 'A classical take on modern living, featuring grand columns and expansive balcony spaces.',
      client: 'Prof. Omokaro',
      year: '2022',
      services: ['Architectural Design', 'Structural Eng.', 'Residential Build']
    },
    {
      id: 9,
      title: 'Boutique Hotel Plaza',
      category: 'Commercial',
      location: 'GRA, Benin City',
      image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=800',
      description: 'Complete architecture and construction of a 15-room boutique hotel with bar and rooftop lounge.',
      client: 'Hidden Gems Suites',
      year: '2023',
      services: ['Architectural Design', 'Project Mgmt', 'Full Build']
    }
  ];

  const filteredProjects = filter === 'All' ? projectsData : projectsData.filter(p => p.category === filter);

  return (
    <div>
      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-primary-dark">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1503387762-592be5a52680?auto=format&fit=crop&q=80&w=2000" 
            alt="Hero background" 
            className="w-full h-full object-cover opacity-30"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 font-heading">Our Projects</h1>
          <p className="text-gray-300 max-w-2xl mx-auto">Witness the physical manifestation of our commitment to excellence across residential and commercial sectors.</p>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-4 mb-16">
            {['All', 'Residential', 'Commercial', 'Renovation', 'Ongoing'].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f as any)}
                className={`px-8 py-2 rounded-full font-bold transition-all border-2 ${filter === f ? 'bg-accent text-white border-accent' : 'bg-transparent text-gray-500 border-gray-200 hover:border-accent hover:text-accent'}`}
              >
                {f}
              </button>
            ))}
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((p) => (
              <div 
                key={p.id} 
                className="group bg-white rounded-lg overflow-hidden shadow-lg border border-gray-100 hover:-translate-y-2 transition-all cursor-pointer"
                onClick={() => setSelectedProject(p)}
              >
                <div className="relative h-64 overflow-hidden">
                  <img src={p.image} alt={p.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute top-4 right-4 bg-accent text-white px-3 py-1 text-xs font-bold rounded">{p.category}</div>
                  <div className="absolute inset-0 bg-primary-dark/80 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <button className="bg-white text-primary-dark px-6 py-2 rounded font-bold">View Details</button>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center text-accent text-sm font-bold mb-2">
                    <MapPin size={14} className="mr-1" /> {p.location}
                  </div>
                  <h4 className="text-xl font-bold mb-0">{p.title}</h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial Section at bottom of Projects */}
      <section className="py-20 bg-light-bg text-center">
        <div className="max-w-4xl mx-auto px-4 italic text-gray-600 text-2xl">
          <div className="flex justify-center text-accent mb-6"><i className="fas fa-quote-left"></i></div>
          <p>"The team at Solidwall transformed my vision for a modern shopping plaza into a reality. Their project management skills kept everything on track despite material price fluctuations."</p>
          <p className="mt-8 not-italic font-bold text-lg text-primary-dark">— Mr. Collins, Managing Director, Ugbowo Plaza</p>
        </div>
      </section>

      {/* Project Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-primary-dark/90" onClick={() => setSelectedProject(null)}></div>
          <div className="relative bg-white w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-xl shadow-2xl flex flex-col md:flex-row">
            <button className="absolute top-4 right-4 z-10 bg-white/50 p-2 rounded-full hover:bg-white transition-colors" onClick={() => setSelectedProject(null)}>
              <X size={24} />
            </button>
            <div className="md:w-1/2">
              <img src={selectedProject.image} alt={selectedProject.title} className="w-full h-full object-cover" />
            </div>
            <div className="md:w-1/2 p-8 md:p-12 overflow-y-auto">
              <span className="bg-accent/10 text-accent px-4 py-1 rounded-full text-sm font-bold mb-6 inline-block">{selectedProject.category}</span>
              <h2 className="text-3xl font-bold mb-6 font-heading">{selectedProject.title}</h2>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">{selectedProject.description}</p>
              
              <div className="grid grid-cols-2 gap-8 mb-10">
                <div>
                  <h4 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-2 flex items-center">
                    <User size={16} className="mr-2" /> Client
                  </h4>
                  <p className="font-bold text-lg">{selectedProject.client}</p>
                </div>
                <div>
                  <h4 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-2 flex items-center">
                    <Calendar size={16} className="mr-2" /> Completion
                  </h4>
                  <p className="font-bold text-lg">{selectedProject.year}</p>
                </div>
                <div className="col-span-2">
                  <h4 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4 flex items-center">
                    <Briefcase size={16} className="mr-2" /> Services Provided
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.services.map((s, i) => (
                      <span key={i} className="bg-gray-100 px-3 py-1 rounded text-sm text-gray-600 font-medium">{s}</span>
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="border-t border-gray-100 pt-8 flex items-center text-accent font-bold">
                <Star size={20} fill="currentColor" className="mr-2" />
                "Exceeded all expectations for quality and timing."
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
