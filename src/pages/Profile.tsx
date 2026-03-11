import { Link } from 'react-router-dom';
import { Search, Verified, MapPin, Clock, Download, Share2, Bookmark, AtSign } from 'lucide-react';

export default function Profile() {
  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col bg-[#f6f7f6] dark:bg-[#151d15] text-slate-900 dark:text-slate-100 overflow-x-hidden font-sans">
      <header className="flex items-center justify-between whitespace-nowrap border-b border-[#4cae4f]/10 px-6 md:px-20 py-4 bg-white dark:bg-slate-900 sticky top-0 z-50">
        <div className="flex items-center gap-12">
          <div className="flex items-center gap-3">
            <div className="text-[#4cae4f] w-6 h-6">
              <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                <path d="M24 4C25.7818 14.2173 33.7827 22.2182 44 24C33.7827 25.7818 25.7818 33.7827 24 44C22.2182 33.7827 14.2173 25.7818 4 24C14.2173 22.2182 22.2182 14.2173 24 4Z" fill="currentColor"></path>
              </svg>
            </div>
            <Link to="/" className="text-slate-900 dark:text-slate-100 text-xl font-bold tracking-tight">WESOURCING</Link>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <Link to="/directory" className="text-slate-600 dark:text-slate-400 text-sm font-medium hover:text-[#4cae4f] transition-colors">Find Talent</Link>
            <a href="#" className="text-slate-600 dark:text-slate-400 text-sm font-medium hover:text-[#4cae4f] transition-colors">Categories</a>
            <a href="#" className="text-slate-600 dark:text-slate-400 text-sm font-medium hover:text-[#4cae4f] transition-colors">About Us</a>
          </nav>
        </div>
        <div className="flex items-center gap-6">
          <label className="hidden lg:flex flex-col min-w-48 h-10">
            <div className="flex w-full flex-1 items-stretch rounded-full h-full bg-slate-100 dark:bg-slate-800 border border-transparent focus-within:border-[#4cae4f]/50 transition-all">
              <div className="text-slate-400 flex items-center justify-center pl-4">
                <Search className="w-5 h-5" />
              </div>
              <input className="flex w-full min-w-0 flex-1 border-none bg-transparent focus:ring-0 text-sm px-3 outline-none" placeholder="Search profiles..." />
            </div>
          </label>
          <button className="flex min-w-[100px] cursor-pointer items-center justify-center rounded-full h-10 px-5 bg-[#4cae4f] text-white text-sm font-semibold hover:bg-[#4cae4f]/90 transition-all shadow-sm">
            Sign In
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto w-full px-6 md:px-20 py-12">
        <div className="flex flex-col md:flex-row gap-12 items-start mb-16">
          <div className="w-full md:w-1/3 lg:w-1/4">
            <div className="aspect-[4/5] rounded-2xl bg-cover bg-center shadow-2xl relative overflow-hidden" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=800')" }}>
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
            </div>
          </div>
          <div className="flex-1 space-y-6">
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <span className="bg-[#4cae4f]/10 text-[#4cae4f] text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full flex items-center gap-1">
                  <Verified className="w-3 h-3" /> Verified Sourcing Manager
                </span>
              </div>
              <h1 className="font-serif text-5xl md:text-6xl text-slate-900 dark:text-slate-100">Alexander Sterling</h1>
              <p className="text-slate-500 dark:text-slate-400 text-xl font-light">Global Strategic Sourcing & Supply Chain Specialist</p>
            </div>
            
            <div className="flex flex-wrap gap-4 pt-4">
              <div className="flex-1 min-w-[140px] p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-sm">
                <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-1">Years of Exp</p>
                <p className="text-2xl font-bold text-[#4cae4f]">15+</p>
              </div>
              <div className="flex-1 min-w-[140px] p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-sm">
                <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-1">Primary Region</p>
                <p className="text-2xl font-bold text-slate-900 dark:text-slate-100">SE Asia & EU</p>
              </div>
              <div className="flex-1 min-w-[140px] p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-sm">
                <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-1">Projects Done</p>
                <p className="text-2xl font-bold text-slate-900 dark:text-slate-100">240+</p>
              </div>
            </div>

            <div className="flex items-center gap-4 text-slate-500 dark:text-slate-400">
              <div className="flex items-center gap-1">
                <MapPin className="w-4 h-4" />
                <span className="text-sm">Based in Singapore / London</span>
              </div>
              <div className="w-1 h-1 bg-slate-300 rounded-full"></div>
              <div className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                <span className="text-sm">Available for New Projects</span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          <div className="lg:col-span-2 space-y-12">
            <section className="space-y-4">
              <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <span className="w-8 h-[2px] bg-[#4cae4f]"></span> About Me
              </h3>
              <div className="prose prose-slate dark:prose-invert max-w-none">
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-lg">
                  With over 15 years of boots-on-the-ground experience in global manufacturing hubs, I specialize in bridging the gap between innovative Western brands and high-capacity manufacturing facilities in Southeast Asia and Eastern Europe. 
                </p>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-lg pt-4">
                  My approach combines rigorous quality assurance protocols with empathetic negotiation strategies that foster long-term, ethical partnerships. I have successfully scaled production for three Fortune 500 companies and mentored dozens of startups through their first large-scale manufacturing runs.
                </p>
              </div>
            </section>

            <section className="space-y-6">
              <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <span className="w-8 h-[2px] bg-[#4cae4f]"></span> Expertise
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-6 rounded-xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800">
                  <h4 className="font-bold text-slate-900 dark:text-slate-100 mb-3 flex items-center gap-2">
                    <svg className="w-5 h-5 text-[#4cae4f]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>
                    Industries
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-full text-xs font-medium text-slate-600 dark:text-slate-400">Sustainable Textiles</span>
                    <span className="px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-full text-xs font-medium text-slate-600 dark:text-slate-400">Consumer Electronics</span>
                    <span className="px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-full text-xs font-medium text-slate-600 dark:text-slate-400">Home Furniture</span>
                    <span className="px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-full text-xs font-medium text-slate-600 dark:text-slate-400">Medical Hardware</span>
                  </div>
                </div>
                <div className="p-6 rounded-xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800">
                  <h4 className="font-bold text-slate-900 dark:text-slate-100 mb-3 flex items-center gap-2">
                    <svg className="w-5 h-5 text-[#4cae4f]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
                    Core Competencies
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-full text-xs font-medium text-slate-600 dark:text-slate-400">Vendor Auditing</span>
                    <span className="px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-full text-xs font-medium text-slate-600 dark:text-slate-400">Cost Optimization</span>
                    <span className="px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-full text-xs font-medium text-slate-600 dark:text-slate-400">Logistics Strategy</span>
                    <span className="px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-full text-xs font-medium text-slate-600 dark:text-slate-400">ESG Compliance</span>
                  </div>
                </div>
              </div>
            </section>

            <section className="space-y-4">
              <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <span className="w-8 h-[2px] bg-[#4cae4f]"></span> Languages
              </h3>
              <div className="flex flex-wrap gap-8">
                <div className="flex flex-col">
                  <span className="text-slate-900 dark:text-slate-100 font-bold">English</span>
                  <span className="text-slate-500 text-sm">Native Proficiency</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-slate-900 dark:text-slate-100 font-bold">Mandarin Chinese</span>
                  <span className="text-slate-500 text-sm">Professional Working</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-slate-900 dark:text-slate-100 font-bold">Vietnamese</span>
                  <span className="text-slate-500 text-sm">Conversational</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-slate-900 dark:text-slate-100 font-bold">German</span>
                  <span className="text-slate-500 text-sm">Professional Working</span>
                </div>
              </div>
            </section>

            <section className="space-y-6">
              <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <span className="w-8 h-[2px] bg-[#4cae4f]"></span> Resume Highlights
              </h3>
              <div className="space-y-8 border-l border-slate-200 dark:border-slate-800 ml-4 pl-8">
                <div className="relative">
                  <div className="absolute -left-[41px] top-1.5 w-4 h-4 rounded-full bg-[#4cae4f] border-4 border-[#f6f7f6] dark:border-[#151d15]"></div>
                  <p className="text-sm font-bold text-[#4cae4f] mb-1">2018 — Present</p>
                  <h4 className="text-xl font-bold text-slate-900 dark:text-slate-100">Senior Director of Sourcing — Global Brands Ltd</h4>
                  <p className="text-slate-600 dark:text-slate-400 mt-2">Overseeing a $400M annual spend across 12 countries. Implementation of AI-driven supply chain tracking reduced lead times by 22%.</p>
                </div>
                <div className="relative">
                  <div className="absolute -left-[41px] top-1.5 w-4 h-4 rounded-full bg-slate-300 dark:bg-slate-700 border-4 border-[#f6f7f6] dark:border-[#151d15]"></div>
                  <p className="text-sm font-bold text-slate-400 mb-1">2014 — 2018</p>
                  <h4 className="text-xl font-bold text-slate-900 dark:text-slate-100">Regional Sourcing Manager — TechConnect Asia</h4>
                  <p className="text-slate-600 dark:text-slate-400 mt-2">Established the first regional office in Vietnam. Vetted and onboarded 40+ new tier-1 suppliers in the electronics sector.</p>
                </div>
              </div>
            </section>
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-28 bg-white dark:bg-slate-900 p-8 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-xl space-y-8">
              <div className="text-center space-y-2">
                <h3 className="font-serif text-2xl text-slate-900 dark:text-slate-100">Contact Alexander</h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm">Typically responds within 4 business hours</p>
              </div>
              <form className="space-y-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Full Name</label>
                  <input className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-lg focus:ring-2 focus:ring-[#4cae4f] text-sm p-3 outline-none" placeholder="Enter your name" type="text" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Work Email</label>
                  <input className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-lg focus:ring-2 focus:ring-[#4cae4f] text-sm p-3 outline-none" placeholder="you@company.com" type="email" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Project Type</label>
                  <select className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-lg focus:ring-2 focus:ring-[#4cae4f] text-sm p-3 outline-none">
                    <option>Sourcing Consultation</option>
                    <option>Full Supply Chain Audit</option>
                    <option>Vendor Negotiation</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Your Message</label>
                  <textarea className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-lg focus:ring-2 focus:ring-[#4cae4f] text-sm p-3 outline-none" placeholder="Tell Alexander about your sourcing needs..." rows={4}></textarea>
                </div>
                <button type="button" className="w-full bg-[#4cae4f] text-white font-bold py-4 rounded-xl hover:bg-[#4cae4f]/90 transition-all shadow-lg shadow-[#4cae4f]/20">
                  Send Message
                </button>
              </form>
              <div className="pt-6 border-t border-slate-100 dark:border-slate-800">
                <button className="w-full flex items-center justify-center gap-2 text-slate-600 dark:text-slate-400 font-medium hover:text-[#4cae4f] transition-colors text-sm">
                  <Download className="w-4 h-4" /> Download Full CV (PDF)
                </button>
              </div>
              <div className="flex justify-center gap-6 pt-4 text-slate-400">
                <a href="#" className="hover:text-[#4cae4f] transition-colors"><Share2 className="w-5 h-5" /></a>
                <a href="#" className="hover:text-[#4cae4f] transition-colors"><Bookmark className="w-5 h-5" /></a>
                <a href="#" className="hover:text-[#4cae4f] transition-colors"><AtSign className="w-5 h-5" /></a>
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="mt-20 border-t border-slate-200 dark:border-slate-800 py-12 px-6 md:px-20 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="text-[#4cae4f] w-5 h-5">
              <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                <path d="M24 4C25.7818 14.2173 33.7827 22.2182 44 24C33.7827 25.7818 25.7818 33.7827 24 44C22.2182 33.7827 14.2173 25.7818 4 24C14.2173 22.2182 22.2182 14.2173 24 4Z" fill="currentColor"></path>
              </svg>
            </div>
            <span className="font-bold text-slate-900 dark:text-slate-100">WESOURCING</span>
          </div>
          <div className="flex gap-8 text-sm text-slate-500 dark:text-slate-400">
            <a href="#" className="hover:text-[#4cae4f]">Privacy Policy</a>
            <a href="#" className="hover:text-[#4cae4f]">Terms of Service</a>
            <a href="#" className="hover:text-[#4cae4f]">Help Center</a>
          </div>
          <p className="text-xs text-slate-400">© 2024 WESOURCING Inc. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
