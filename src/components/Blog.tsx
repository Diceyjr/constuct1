import { useState } from 'react';
import { BlogPost } from '../types';
import { ArrowLeft, User, Calendar, Tag, ChevronRight, Mail } from 'lucide-react';

export default function Blog() {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  const posts: BlogPost[] = [
    {
      id: 1,
      title: 'Current Trends in Nigerian Residential Architecture (2024)',
      category: 'Design Trends',
      image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800',
      excerpt: 'From open-plan living to energy-efficient cooling, discover what modern Nigerian homeowners are asking for this year.',
      author: 'Arch. Efe Omonuwa',
      date: 'April 15, 2024',
      content: 'Nigerian residential architecture is undergoing a massive shift. The modern homeowner is looking for functionality combined with luxury. In Benin City and and across Lagos, we are seeing a move away from the massive, heavily segmented mansions of the 90s towards more open, breathable spaces. Energy efficiency is also becoming a key priority, with integrated solar solutions and strategic window placements for natural cooling. At Solidwall Construction, we incorporate these trends into our initial design phase to ensure your home remains relevant for decades.'
    },
    {
      id: 2,
      title: '5 Cost-Saving Tips for Your First Storey Building',
      category: 'Construction Tips',
      image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=800',
      excerpt: 'Building your first home in Edo State? Here is how to manage your budget without compromising on quality.',
      author: 'Engr. Kelvin Imasuen',
      date: 'March 22, 2024',
      content: 'Managing a construction budget in Nigeria can be challenging due to fluctuating material costs. First, secure your critical materials early—cement, rods, and roofing sheets. Second, avoid unnecessary structural complexities that don\'t add functional value. Third, ensure professional supervision; mistakes on site are the most expensive costs you will face. Finally, work with a fixed-quote contractor like Solidwall to avoid "hidden costs" halfway through the project.'
    },
    {
      id: 3,
      title: 'Structural Integrity: Why Your Foundation Matters Most',
      category: 'Construction Tips',
      image: 'https://images.unsplash.com/photo-1503387762-592be5a52680?auto=format&fit=crop&q=80&w=800',
      excerpt: 'Understanding the different types of foundations for the unique soil profiles found in Benin City.',
      author: 'Engr. Kelvin Imasuen',
      date: 'February 10, 2024',
      content: 'Benin City soil profiles vary significantly from the red plains of Ugbowo to the softer terrains near Ikpoba Hill. A standard "one-size-fits-all" foundation is a recipe for disaster. We conduct thorough soil tests before any design. Whether you need a standard strip foundation, a raft, or even mini-piling, the structural integrity of your building depends entirely on what is underground. We don\'t cut corners here.'
    },
    {
      id: 4,
      title: 'Solidwall Expands Operations to Delta and Lagos',
      category: 'Company News',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800',
      excerpt: 'Due to increasing demand, we are excited to announce our new project management hubs outside Edo State.',
      author: 'Arch. Efe Omonuwa',
      date: 'January 05, 2024',
      content: 'Solidwall Construction is growing! While Benin City remains our home and headquarters, our reputation for quality has led to significant projects in Lagos and Asaba. To better serve our clients in these regions, we have now formally established logistics and supervision hubs to ensure the same level of excellence you have come to expect from us in Benin.'
    },
    {
      id: 5,
      title: 'The Future of Real Estate Investment in Edo State',
      category: 'Design Trends',
      image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=800',
      excerpt: 'Where should you be building your next rental property? A look at emerging high-growth areas.',
      author: 'Mrs. Joy Idemudia',
      date: 'December 12, 2023',
      content: 'Edo State is currently experiencing a real estate boom. Areas like the Airport Road extension and the new GRA extensions are showing high rental yield potential. Investors are looking for modern, secure complexes rather than traditional standalone houses. Multi-unit apartments are the current goldmine. At Solidwall, we advise clients on how to design "Commercial-Residential" hybrids that maximize investment returns.'
    },
    {
      id: 6,
      title: 'Renovating an Old Property vs. Building from Scratch',
      category: 'Construction Tips',
      image: 'https://images.unsplash.com/photo-1505798577917-a65157d3320a?auto=format&fit=crop&q=80&w=800',
      excerpt: 'A detailed cost-benefit analysis for property owners looking to modernize their holdings.',
      author: 'Mr. David Okonofa',
      date: 'November 18, 2023',
      content: 'When is it better to tear it down and when should you renovate? Renovation is often faster but can hide structural "ghosts" that cost more in the long run. Building from scratch allows for modern electrical and plumbing integration from day one. We perform a "Structural Audit" for all potential renovation projects to help our clients make the most financially sound decision.'
    }
  ];

  if (selectedPost) {
    return (
      <div className="pt-32 pb-24 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <button 
            onClick={() => setSelectedPost(null)}
            className="flex items-center text-accent font-bold mb-10 hover:-translate-x-2 transition-transform"
          >
            <ArrowLeft size={18} className="mr-2" /> Back to Blog
          </button>
          
          <div className="mb-12">
            <span className="bg-accent/10 text-accent px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-6 inline-block">
              {selectedPost.category}
            </span>
            <h1 className="text-4xl md:text-5xl font-bold font-heading mb-6">{selectedPost.title}</h1>
            <div className="flex flex-wrap items-center gap-6 text-gray-500 text-sm">
              <div className="flex items-center"><User size={16} className="mr-2 text-accent" /> {selectedPost.author}</div>
              <div className="flex items-center"><Calendar size={16} className="mr-2 text-accent" /> {selectedPost.date}</div>
            </div>
          </div>

          <img src={selectedPost.image} alt={selectedPost.title} className="w-full h-[500px] object-cover rounded-2xl shadow-xl mb-12" />
          
          <div className="prose prose-lg max-w-none text-gray-600 leading-relaxed space-y-6">
            <p className="text-xl font-medium text-primary-dark">{selectedPost.excerpt}</p>
            <p>{selectedPost.content}</p>
            <p>One of the biggest hurdles many people face is the fear of the unknown—uncertainty about materials, labor, and the final look of the project. This is why we have invested in technology and transparent management processes. Our blog is just one way we try to educate and empower our clients in Nigeria.</p>
            <p>If you're considering a project and aren't sure where to start, we encourage you to book a free consultation with our team. We love talking about construction and helping your vision come to life.</p>
          </div>

          <div className="mt-20 pt-10 border-t border-gray-100">
            <h4 className="text-2xl font-bold font-heading mb-8">Suggested Posts</h4>
            <div className="grid md:grid-cols-2 gap-8">
              {posts.filter(p => p.id !== selectedPost.id).slice(0, 2).map(p => (
                <div key={p.id} className="cursor-pointer" onClick={() => setSelectedPost(p)}>
                  <img src={p.image} className="w-full h-48 object-cover rounded-lg mb-4" />
                  <h5 className="font-bold text-lg hover:text-accent transition-colors">{p.title}</h5>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-primary-dark">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=2000" 
            alt="Hero background" 
            className="w-full h-full object-cover opacity-30"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 font-heading">News & Insights</h1>
          <p className="text-gray-300">Expert advice on construction, design, and property investment in Benin City.</p>
        </div>
      </section>

      {/* Blog Grid with Sidebar */}
      <section className="py-24 bg-light-bg">
        <div className="max-w-7xl mx-auto px-4 lg:flex gap-12">
          {/* Main Content */}
          <div className="lg:w-2/3 grid md:grid-cols-2 gap-8">
            {posts.map((post) => (
              <div key={post.id} className="bg-white rounded-xl overflow-hidden shadow-sm group hover:shadow-xl transition-all h-full flex flex-col">
                <div className="relative h-56 overflow-hidden">
                  <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute top-4 left-4 bg-accent text-white px-3 py-1 text-xs font-bold rounded">{post.category}</div>
                </div>
                <div className="p-8 flex flex-col flex-grow">
                  <div className="flex items-center text-gray-400 text-xs mb-4">
                    <Calendar size={14} className="mr-1" /> {post.date}
                  </div>
                  <h3 className="text-xl font-bold mb-4 font-heading hover:text-accent transition-colors cursor-pointer" onClick={() => setSelectedPost(post)}>{post.title}</h3>
                  <p className="text-gray-500 text-sm mb-6 flex-grow">{post.excerpt}</p>
                  <button 
                    onClick={() => setSelectedPost(post)}
                    className="text-accent font-bold flex items-center text-sm group"
                  >
                    READ MORE <ChevronRight size={16} className="ml-1 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Sidebar */}
          <aside className="lg:w-1/3 mt-16 lg:mt-0 space-y-12">
            {/* Newsletter */}
            <div className="bg-primary-dark p-10 rounded-xl text-white">
              <div className="flex justify-center text-accent mb-6"><Mail size={48} /></div>
              <h4 className="text-2xl font-bold font-heading mb-4 text-center">Subscribe Weekly</h4>
              <p className="text-gray-400 text-sm text-center mb-8">Get construction tips and company news directly in your inbox.</p>
              <form className="space-y-4">
                <input type="text" placeholder="Full Name" className="w-full bg-white/10 border border-white/20 rounded px-4 py-3 focus:border-accent outline-none" />
                <input type="email" placeholder="Email Address" className="w-full bg-white/10 border border-white/20 rounded px-4 py-3 focus:border-accent outline-none" />
                <button className="w-full bg-accent text-white font-bold py-3 rounded hover:bg-accent/90 transition-all">Join Insider List</button>
              </form>
            </div>

            {/* Recent Posts */}
            <div className="bg-white p-8 rounded-xl shadow-sm">
              <h4 className="text-xl font-bold font-heading mb-6 border-b border-gray-100 pb-4">Popular Posts</h4>
              <div className="space-y-6">
                {posts.slice(0, 3).map(p => (
                  <div key={p.id} className="flex gap-4 cursor-pointer group" onClick={() => setSelectedPost(p)}>
                    <img src={p.image} className="w-20 h-20 rounded object-cover flex-shrink-0" />
                    <div>
                      <h5 className="font-bold text-sm leading-tight group-hover:text-accent transition-colors">{p.title}</h5>
                      <p className="text-gray-400 text-[10px] mt-2 flex items-center"><Calendar size={10} className="mr-1" /> {p.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Categories */}
            <div className="bg-white p-8 rounded-xl shadow-sm">
              <h4 className="text-xl font-bold font-heading mb-6 border-b border-gray-100 pb-4">Read by Category</h4>
              <div className="space-y-3">
                {['Construction Tips', 'Design Trends', 'Company News'].map(cat => (
                  <div key={cat} className="flex justify-between items-center text-gray-600 hover:text-accent cursor-pointer group transtion-all">
                    <span className="flex items-center"><ChevronRight size={14} className="mr-2 text-accent" /> {cat}</span>
                    <span className="bg-gray-100 px-2 py-1 rounded text-[10px] group-hover:bg-accent group-hover:text-white">5</span>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
