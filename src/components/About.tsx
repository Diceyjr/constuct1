import { Target, Eye, Shield, Award, Briefcase, Zap, Heart, Users, Settings } from 'lucide-react';
import { motion } from 'motion/react';

export default function About() {
  const values = [
    { icon: <Shield size={32} />, title: 'Integrity', desc: 'We maintain the highest level of transparency and honesty in all our dealings.' },
    { icon: <Award size={32} />, title: 'Quality', desc: 'Every brick laid and line drawn is a testament to our commitment to excellence.' },
    { icon: <Briefcase size={32} />, title: 'Innovation', desc: 'We leverage modern construction technologies to deliver smarter buildings.' },
    { icon: <Heart size={32} />, title: 'Client-First', desc: 'Your satisfaction is our primary metric of success for every project.' }
  ];

  const team = [
    { name: 'Arch. Efe Omonuwa', role: 'Managing Director / CEO', desc: 'Visionary architect with 15+ years experience in Nigerian construction.' },
    { name: 'Engr. Kelvin Imasuen', role: 'Chief Site Engineer', desc: 'Specialist in structural integrity and massive civil works.' },
    { name: 'Mrs. Joy Idemudia', role: 'Lead Architectural Designer', desc: 'Creative force behind our award-winning residential designs.' },
    { name: 'Mr. David Okonofa', role: 'Project Manager', desc: 'Expert in scheduling, cost control, and logistics management.' }
  ];

  return (
    <div>
      {/* Page Hero */}
      <section className="h-[140px] bg-primary-dark flex flex-col items-center justify-center text-white relative overflow-hidden pt-8">
        <h2 className="text-3xl md:text-[32px] font-black mb-2 font-heading tracking-tight">About Our Company</h2>
        <div className="text-[13px] opacity-70 tracking-wide font-medium">Home / About Us</div>
      </section>

      {/* Story Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-10 grid lg:grid-cols-2 lg:gap-16 items-center">
          <div className="mb-12 lg:mb-0">
            <h3 className="text-primary-dark text-3xl md:text-4xl font-black font-heading mb-6 leading-tight">Crafting the Skyline of Benin City</h3>
            <div className="space-y-6 text-gray-600 text-base leading-relaxed">
              <p>Solidwall Construction LTD is a leading indigenous architectural and construction firm based in Edo State. For over a decade, we have been at the forefront of delivering high-quality residential and commercial projects across Nigeria.</p>
              <p>Our team of COREN certified engineers and NIA architects work seamlessly to ensure every project meets international standards of safety, durability, and aesthetics.</p>
            </div>
          </div>
          <div className="h-[350px] bg-gray-100 rounded-xl overflow-hidden shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1503387762-592dea58ef23?auto=format&fit=crop&q=80&w=800" 
              alt="Our background" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-light-bg">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-12">
          <motion.div 
            whileHover={{ y: -10 }}
            className="bg-white p-12 rounded-xl border-l-8 border-accent shadow-lg"
          >
            <div className="bg-accent/10 w-16 h-16 rounded-full flex items-center justify-center mb-6">
              <Target className="text-accent" size={32} />
            </div>
            <h4 className="text-2xl font-bold mb-4 font-heading">Our Mission</h4>
            <p className="text-gray-600 text-lg">
              To deliver premium architectural designs and construction services that exceed expectations through innovation, structural integrity, and professional craftsmanship, while fostering long-term relationships with our clients in Nigeria and beyond.
            </p>
          </motion.div>

          <motion.div 
            whileHover={{ y: -10 }}
            className="bg-primary-dark p-12 rounded-xl border-l-8 border-white shadow-lg text-white"
          >
            <div className="bg-white/10 w-16 h-16 rounded-full flex items-center justify-center mb-6">
              <Eye className="text-white" size={32} />
            </div>
            <h4 className="text-2xl font-bold mb-4 font-heading">Our Vision</h4>
            <p className="text-gray-300 text-lg">
              To be the most trusted and sought-after construction company in Nigeria, recognized for setting new standards in architectural beauty and structural safety for the next generation of African property owners.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-accent text-center font-bold uppercase tracking-widest mb-4">Values</h2>
          <h3 className="text-3xl md:text-4xl text-center font-bold font-heading mb-16">The Pillars of Our Success</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((v, i) => (
              <div key={i} className="text-center p-8 bg-light-bg rounded-lg group hover:bg-accent transition-all duration-300">
                <div className="text-accent group-hover:text-white transition-colors mb-4 flex justify-center">{v.icon}</div>
                <h4 className="text-xl font-bold mb-2 group-hover:text-white transition-colors">{v.title}</h4>
                <p className="text-gray-500 group-hover:text-white/80 transition-colors">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 bg-light-bg">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-accent text-center font-bold uppercase tracking-widest mb-4">Leadership</h2>
          <h3 className="text-3xl md:text-4xl text-center font-bold font-heading mb-16">The Minds Behind the Magic</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((t, i) => (
              <div key={i} className="bg-white rounded-lg overflow-hidden shadow-md group">
                <div className="h-64 bg-gray-200 flex items-center justify-center">
                  <Users className="text-gray-400" size={64} />
                </div>
                <div className="p-6 text-center">
                  <h4 className="text-xl font-bold mb-1">{t.name}</h4>
                  <p className="text-accent font-semibold text-sm mb-4">{t.role}</p>
                  <p className="text-gray-500 text-sm">{t.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Accreditation strip */}
      <section className="py-12 bg-white border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-60">
          <div className="flex items-center font-bold text-gray-400 text-xl italic"><Settings className="mr-2" /> COREN CERTIFIED</div>
          <div className="flex items-center font-bold text-gray-400 text-xl italic"><Award className="mr-2" /> NIA REGISTERED</div>
          <div className="flex items-center font-bold text-gray-400 text-xl italic"><Shield className="mr-2" /> NIOB AFFILIATED</div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-primary-dark text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="flex gap-6">
              <div className="bg-accent w-12 h-12 flex-shrink-0 flex items-center justify-center rounded font-bold text-2xl">01</div>
              <div>
                <h4 className="text-xl font-bold mb-3">Modern Equipment</h4>
                <p className="text-gray-400">We utilize the latest survey and construction machinery to ensure precision and speed.</p>
              </div>
            </div>
            <div className="flex gap-6">
              <div className="bg-accent w-12 h-12 flex-shrink-0 flex items-center justify-center rounded font-bold text-2xl">02</div>
              <div>
                <h4 className="text-xl font-bold mb-3">Professional Ethics</h4>
                <p className="text-gray-400">No hidden costs. No cutting corners on materials. We build strictly to design specifications.</p>
              </div>
            </div>
            <div className="flex gap-6">
              <div className="bg-accent w-12 h-12 flex-shrink-0 flex items-center justify-center rounded font-bold text-2xl">03</div>
              <div>
                <h4 className="text-xl font-bold mb-3">Swift Delivery</h4>
                <p className="text-gray-400">Our project management team ensures deadlines are met without compromising safety standards.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
