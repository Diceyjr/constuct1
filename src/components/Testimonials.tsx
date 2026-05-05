import { Star, Play, MessageSquare, Quote } from 'lucide-react';

export default function Testimonials() {
  const reviews = [
    { name: 'Dr. Osazuwa', location: 'GRA Benin City', text: 'Solidwall Construction exceeded my expectations. Building in Nigeria from abroad is always risky, but they provided constant updates and delivered a masterpiece.', rating: 5, date: 'October 2023', project: '4-Bedroom Duplex' },
    { name: 'Engr. Osasere Ighodaro', location: 'Benin City', text: 'Professionalism at its peak. Their architectural designs are modern and efficient. Highly recommended for commercial projects.', rating: 5, date: 'January 2024', project: 'Ugbowo Shopping Plaza' },
    { name: 'Mrs. Akpan', location: 'Airport Road, Benin', text: 'They handled the renovation of our family house with so much care. The result was a stunning transformation that retained its original soul.', rating: 5, date: 'August 2023', project: 'Storey Building Remodel' },
    { name: 'Chief Segun', location: 'Lagos', text: 'Transparent billing and honest material sourcing. I never felt cheated during our 12-month construction journey.', rating: 5, date: 'December 2023', project: '3-Bedroom Bungalow' },
    { name: 'Mr. Collins', location: 'Benin City', text: 'Solidwall is the best site engineering team in Edo State. They solved a complex drainage issue before starting our foundation.', rating: 5, date: 'July 2023', project: 'Industrial Warehouse' },
    { name: 'Pst. (Mrs) Faith', location: 'Sapele Road', text: 'Quiet, professional, and spiritual about their work. They treated our church project like their own.', rating: 4, date: 'May 2023', project: 'Community Center' },
    { name: 'Alhaji Musa', location: 'Abuja/Benin', text: 'I build across the country, and Solidwall is among the top three construction firms I have worked with in Nigeria.', rating: 5, date: 'March 2024', project: 'Residential Estate' },
    { name: 'Bar. Efosa', location: 'Uselu, Benin', text: 'They handle permits and approvals effortlessly. Saved me months of back-and-forth with government officials.', rating: 5, date: 'November 2023', project: 'Classic 2-Storey Home' },
    { name: 'Engr. Agho', location: 'Ekosodin', text: 'Structural integrity is their watchword. No shaking when Solidwall is on site.', rating: 5, date: 'February 2024', project: 'Mini Estate' }
  ];

  return (
    <div>
      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-primary-dark">
        <div className="absolute inset-0 z-0 text-white">
          <img 
            src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=2000" 
            alt="Hero background" 
            className="w-full h-full object-cover opacity-30"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 font-heading">What Our Clients Say</h1>
          <p className="text-gray-300">Read honest feedback from the people who live and work in the spaces we build.</p>
        </div>
      </section>

      {/* Rating Summary */}
      <section className="py-16 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 lg:flex items-center gap-16">
          <div className="lg:w-1/3 text-center mb-12 lg:mb-0">
            <p className="text-8xl font-bold text-primary-dark font-heading">4.9</p>
            <div className="flex justify-center text-accent my-4">
              {[...Array(5)].map((_, i) => <Star key={i} size={28} fill={i < 4 ? 'currentColor' : 'none'} className={i === 4 ? 'text-accent' : ''} stroke="currentColor" />)}
            </div>
            <p className="text-gray-500 font-bold uppercase tracking-widest text-sm">36 Google Reviews & counting</p>
          </div>
          
          <div className="lg:w-2/3 space-y-4">
            {[
              { label: '5 Star', width: '92%', count: 32 },
              { label: '4 Star', width: '5%', count: 3 },
              { label: '3 Star', width: '3%', count: 1 },
              { label: '2 Star', width: '0%', count: 0 },
              { label: '1 Star', width: '0%', count: 0 }
            ].map((bar, i) => (
              <div key={i} className="flex items-center gap-4">
                <span className="w-16 text-sm font-bold text-gray-500">{bar.label}</span>
                <div className="flex-1 h-3 bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full bg-accent" style={{ width: bar.width }}></div>
                </div>
                <span className="w-8 text-sm text-gray-400">{bar.count}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="py-24 bg-light-bg">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {reviews.map((r, i) => (
              <div key={i} className="bg-white p-10 rounded-2xl shadow-sm border border-gray-100 relative group hover:shadow-xl hover:-translate-y-1 transition-all">
                <div className="absolute top-6 right-8 text-accent/20"><Quote size={40} /></div>
                <div className="flex text-accent mb-6">
                  {[...Array(5)].map((_, idx) => <Star key={idx} size={16} fill={idx < r.rating ? 'currentColor' : 'none'} />)}
                </div>
                <p className="text-gray-600 mb-8 italic leading-relaxed">"{r.text}"</p>
                <div className="flex items-center justify-between border-t border-gray-100 pt-6">
                  <div>
                    <h4 className="font-bold text-primary-dark">{r.name}</h4>
                    <p className="text-accent text-xs font-bold uppercase tracking-wider">{r.project}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-400 uppercase font-bold">{r.location}</p>
                    <p className="text-[10px] text-gray-400">{r.date}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Video Testimonials */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-accent uppercase tracking-widest font-bold mb-4">Video Reviews</h2>
            <h3 className="text-3xl md:text-4xl font-bold font-heading">Real Stories on Camera</h3>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12">
            {[1, 2].map((v) => (
              <div key={v} className="relative aspect-video rounded-xl overflow-hidden group shadow-2xl cursor-pointer">
                <img src={`https://images.unsplash.com/photo-154${v === 1 ? '1888946425' : '1913057-81766a5b6f0e'}?auto=format&fit=crop&q=80&w=1200`} alt="Client Video" className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                <div className="absolute inset-0 bg-primary-dark/40 flex items-center justify-center group-hover:bg-primary-dark/20 transition-all">
                  <div className="w-20 h-20 bg-accent text-white rounded-full flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
                    <Play size={32} fill="currentColor" />
                  </div>
                </div>
                <div className="absolute bottom-6 left-6 text-white">
                  <p className="font-bold text-xl">{v === 1 ? 'Structural Review: Factory Plaza' : 'Home Design Walkthrough: GRA Villa'}</p>
                  <p className="text-gray-200">Verified Professional Client Review</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Google Reviews CTA */}
      <section className="py-20 bg-accent text-white text-center">
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex justify-center mb-6"><MessageSquare size={48} /></div>
          <h2 className="text-4xl md:text-5xl font-bold mb-8 font-heading">Happy with our work?</h2>
          <p className="text-xl mb-10">We appreciate your support. Leave us a 5-star review on Google so we can help more people build their dreams.</p>
          <a 
            href="#" 
            className="bg-primary-dark text-white inline-block px-10 py-4 rounded-md text-xl font-bold hover:bg-white hover:text-primary-dark transition-all"
          >
            Leave a Review on Google
          </a>
        </div>
      </section>
    </div>
  );
}
