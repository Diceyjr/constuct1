import React, { useState } from 'react';
import { MapPin, Phone, Clock, Mail, Send, ChevronDown, ChevronUp } from 'lucide-react';

export default function Contact() {
  const [formState, setFormState] = useState({ name: '', email: '', phone: '', service: '', type: '', budget: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setFormState({ name: '', email: '', phone: '', service: '', type: '', budget: '', message: '' });
    }, 1500);
  };

  const faqs = [
    { q: 'How long does a typical duplex construction take?', a: 'On average, a standard duplex construction in Benin City takes between 6 to 12 months, depending on the complexity of design and continuity of funding.' },
    { q: 'Do you handle building permits and Edo State approvals?', a: 'Yes, we have a specialized team that handles all statutory requirements, including town planning approvals and COREN-regulated certifications.' },
    { q: 'Can I build from abroad with Solidwall Construction?', a: 'Absolutely. Over 40% of our clients reside overseas. We provide daily/weekly progress reports, photo evidence, and a secure payment schedule.' },
    { q: 'What is your architectural design fee structure?', a: 'Our fees are based on the scale and complexity of the project. We offer everything from basic 2D blueprints to immersive 3D VR walkthroughs.' },
    { q: 'Do you provide material supply services?', a: 'We source high-quality materials directly from trusted manufacturers to ensure durability and reduce costs for our clients.' },
    { q: 'What kind of guarantees do you offer on structural works?', a: 'We provide a 10-year structural integrity guarantee on all our new building projects, backed by professional liability insurance.' }
  ];

  return (
    <div>
      {/* Hero */}
      <section className="h-[140px] bg-primary-dark flex flex-col items-center justify-center text-white relative overflow-hidden pt-8 shrink-0">
        <h2 className="text-3xl md:text-[32px] font-black mb-2 font-heading tracking-tight text-center">Get In Touch</h2>
        <div className="text-[13px] opacity-70 tracking-wide font-medium">Home / Contact</div>
      </section>

      {/* Contact Content */}
      <section className="py-16 md:py-24 bg-light-bg">
        <div className="max-w-7xl mx-auto px-4 md:px-10 grid lg:grid-cols-[1fr_1.5fr] gap-10">
          {/* Info Side */}
          <div className="flex flex-col gap-6">
            <div className="theme-card flex items-center gap-5">
              <div className="text-2xl">📍</div>
              <div>
                <h4 className="text-sm font-bold text-primary-dark uppercase tracking-tight">Address</h4>
                <p className="text-xs text-gray-500 font-medium">237A Ugbowo Lagos Rd, Benin City</p>
              </div>
            </div>
            <div className="theme-card flex items-center gap-5">
              <div className="text-2xl">📞</div>
              <div>
                <h4 className="text-sm font-bold text-primary-dark uppercase tracking-tight">Phone Number</h4>
                <p className="text-xs text-gray-500 font-medium">0816 293 0106</p>
              </div>
            </div>
            <div className="theme-card flex items-center gap-5">
              <div className="text-2xl">🕐</div>
              <div>
                <h4 className="text-sm font-bold text-primary-dark uppercase tracking-tight">Working Hours</h4>
                <p className="text-xs text-gray-500 font-medium">Mon - Sat, 9:00 AM - 6:00 PM</p>
              </div>
            </div>

            <div className="bg-primary-dark text-white p-8 rounded-xl mt-4 flex-grow">
              <h4 className="text-xl font-bold font-heading mb-6">WhatsApp Us Direct</h4>
              <a 
                href="https://wa.me/2348162930106" 
                className="inline-flex items-center gap-3 bg-white/10 hover:bg-white/20 transition-all px-4 py-3 rounded w-full"
              >
                <i className="fab fa-whatsapp text-2xl text-[#25D366]"></i>
                <span className="font-bold text-sm text-white">Send Instant Message</span>
              </a>
            </div>
          </div>

          {/* Form Side */}
          <div className="bg-white p-10 rounded-xl shadow-xl">
             {submitted ? (
                <div className="text-center py-10">
                  <div className="text-green-500 mb-6 flex justify-center"><Send size={60} /></div>
                  <h3 className="text-2xl font-black font-heading mb-4 text-primary-dark uppercase">SUBMITTED!</h3>
                  <p className="text-gray-500">Thank you. Our experts will contact you within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold text-primary-dark uppercase tracking-wider">FULL NAME</label>
                    <input required value={formState.name} onChange={e => setFormState({...formState, name: e.target.value})} type="text" placeholder="e.g. Osas Ighodaro" className="w-full border border-gray-200 rounded px-4 py-2.5 focus:border-accent outline-none text-sm transition-colors text-primary-dark" />
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-bold text-primary-dark uppercase tracking-wider">PHONE NUMBER</label>
                      <input required value={formState.phone} onChange={e => setFormState({...formState, phone: e.target.value})} type="tel" placeholder="0816 293 0106" className="w-full border border-gray-200 rounded px-4 py-2.5 focus:border-accent outline-none text-sm transition-colors text-primary-dark" />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-bold text-primary-dark uppercase tracking-wider">SERVICE TYPE</label>
                      <select required value={formState.service} onChange={e => setFormState({...formState, service: e.target.value})} className="w-full border border-gray-200 rounded px-4 py-2.5 focus:border-accent outline-none text-sm bg-transparent text-primary-dark">
                        <option value="">Select Service</option>
                        <option>Residential Building</option>
                        <option>Architectural Design</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold text-primary-dark uppercase tracking-wider">YOUR MESSAGE</label>
                    <textarea required value={formState.message} onChange={e => setFormState({...formState, message: e.target.value})} rows={3} placeholder="How can we help you?" className="w-full border border-gray-200 rounded px-4 py-2.5 focus:border-accent outline-none text-sm resize-none transition-colors text-primary-dark"></textarea>
                  </div>

                  <button className="w-full bg-accent text-white font-black py-4 rounded text-sm uppercase tracking-widest hover:bg-primary-dark transition-all shadow-lg hover:shadow-accent/20">
                    {isSubmitting ? 'SENDING...' : 'SEND ENQUIRY'}
                  </button>
                </form>
              )}
          </div>

          {/* Right Area (Integrated into Grid) */}
          <div className="flex flex-col gap-8">
            <div className="bg-gray-200 rounded-2xl overflow-hidden shadow-xl h-[450px]">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3965.176219198642!2d5.590130574246844!3d6.371255825313926!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1040d39f4ff681a9%3A0xc3191f6305c5cf!2s237a%20Lagos%20Rd%2C%20Ugbowo%20300103%2C%20Benin%20City!5e0!3m2!1sen!2sng!4v1714950000000!5m2!1sen!2sng" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>

            <div className="bg-primary-dark text-white p-12 rounded-2xl flex-grow">
              <h4 className="text-2xl font-bold font-heading mb-8">Connect with us online</h4>
              <div className="space-y-6 mb-12">
                <a href="https://wa.me/2348162930106" className="flex items-center group text-lg">
                  <div className="bg-white/10 p-3 rounded mr-4 group-hover:bg-accent transition-colors"><i className="fab fa-whatsapp text-2xl"></i></div>
                  <span>Direct WhatsApp Message</span>
                </a>
                <div className="flex items-center text-lg">
                  <div className="bg-white/10 p-3 rounded mr-4"><Mail size={24} /></div>
                  <span>info@solidwallconstruction.com</span>
                </div>
              </div>
              <div className="flex gap-6">
                <a href="#" className="bg-white/10 w-12 h-12 flex items-center justify-center rounded-full hover:bg-accent transition-colors"><i className="fab fa-facebook-f"></i></a>
                <a href="#" className="bg-white/10 w-12 h-12 flex items-center justify-center rounded-full hover:bg-accent transition-colors"><i className="fab fa-instagram"></i></a>
                <a href="#" className="bg-white/10 w-12 h-12 flex items-center justify-center rounded-full hover:bg-accent transition-colors"><i className="fab fa-linkedin-in"></i></a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-accent text-center font-bold uppercase tracking-widest mb-4">FAQ</h2>
          <h3 className="text-3xl md:text-4xl text-center font-bold font-heading mb-16">Frequently Asked Questions</h3>
          
          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div key={idx} className="border border-gray-100 rounded-xl overflow-hidden">
                <button 
                  onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                  className="w-full flex items-center justify-between p-6 text-left font-bold text-lg hover:bg-light-bg transition-colors"
                >
                  {faq.q}
                  {activeFaq === idx ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                </button>
                <div className={`p-6 pt-0 text-gray-500 leading-relaxed transition-all duration-300 ${activeFaq === idx ? 'block' : 'hidden'}`}>
                  {faq.a}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
