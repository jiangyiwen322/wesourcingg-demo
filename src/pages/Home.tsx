import { Link } from 'react-router-dom';
import { ShieldCheck, Globe, Brain, ArrowRight, Share2, Link as LinkIcon, AtSign, CheckCircle2 } from 'lucide-react';

export default function Home() {
  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden bg-[#f6f7f6] dark:bg-[#151d15] font-sans text-slate-900 dark:text-slate-100 transition-colors duration-300">
      <header className="sticky top-0 z-50 w-full border-b border-[#4cae4f]/10 bg-[#f6f7f6]/80 backdrop-blur-md dark:bg-[#151d15]/80">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#4cae4f] text-white">
              <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" className="w-6 h-6">
                <path d="M24 4C25.7818 14.2173 33.7827 22.2182 44 24C33.7827 25.7818 25.7818 33.7827 24 44C22.2182 33.7827 14.2173 25.7818 4 24C14.2173 22.2182 22.2182 14.2173 24 4Z" fill="currentColor"></path>
              </svg>
            </div>
            <Link to="/" className="text-xl font-black tracking-tight text-slate-900 dark:text-white">WESOURCING</Link>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <Link to="/directory" className="text-sm font-semibold hover:text-[#4cae4f] transition-colors">Experts</Link>
            <a href="#" className="text-sm font-semibold hover:text-[#4cae4f] transition-colors">How it Works</a>
            <a href="#" className="text-sm font-semibold hover:text-[#4cae4f] transition-colors">About</a>
            <a href="#" className="text-sm font-semibold hover:text-[#4cae4f] transition-colors">Pricing</a>
          </nav>
          <div className="flex items-center gap-4">
            <button className="hidden lg:flex items-center justify-center rounded-xl border border-[#4cae4f]/20 bg-transparent px-5 py-2 text-sm font-bold transition-all hover:bg-[#4cae4f]/5 dark:text-white">
              Log In
            </button>
            <Link to="/signup" className="flex items-center justify-center rounded-xl bg-[#4cae4f] px-5 py-2 text-sm font-bold text-white shadow-lg shadow-[#4cae4f]/20 transition-all hover:scale-105 active:scale-95">
              Join as a Manager
            </Link>
          </div>
        </div>
      </header>
      
      <main className="flex-grow">
        <section className="relative overflow-hidden px-6 py-16 lg:px-10 lg:py-24">
          <div className="mx-auto max-w-7xl">
            <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
              <div className="flex flex-col gap-8">
                <div className="inline-flex w-fit items-center gap-2 rounded-full bg-[#4cae4f]/10 px-4 py-1 text-xs font-bold uppercase tracking-wider text-[#4cae4f]">
                  <CheckCircle2 className="w-4 h-4" />
                  Elite Sourcing Network
                </div>
                <h1 className="font-serif text-5xl font-bold leading-[1.1] text-slate-900 dark:text-white lg:text-7xl">
                  Connecting Global Brands with <span className="text-[#4cae4f] italic">Expert</span> Sourcing Talent
                </h1>
                <p className="max-w-xl text-lg leading-relaxed text-slate-600 dark:text-slate-400 lg:text-xl">
                  Access a curated network of elite female sourcing managers dedicated to scaling your supply chain with precision, ethical standards, and unmatched industry expertise.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Link to="/directory" className="flex items-center justify-center h-14 rounded-xl bg-[#4cae4f] px-8 text-lg font-bold text-white shadow-xl shadow-[#4cae4f]/20 transition-all hover:bg-[#4cae4f]/90">
                    Browse Experts
                  </Link>
                  <Link to="/signup" className="flex items-center justify-center h-14 rounded-xl border-2 border-[#4cae4f]/30 px-8 text-lg font-bold text-slate-900 transition-all hover:border-[#4cae4f] hover:bg-[#4cae4f]/5 dark:text-white">
                    Join as a Manager
                  </Link>
                </div>
              </div>
              <div className="relative">
                <div className="aspect-square w-full rounded-3xl bg-slate-200 object-cover shadow-2xl dark:bg-slate-800" style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800")', backgroundSize: 'cover', backgroundPosition: 'center' }}>
                </div>
                <div className="absolute -bottom-6 -left-6 rounded-2xl bg-white p-6 shadow-xl dark:bg-[#151d15] border border-[#4cae4f]/10">
                  <div className="flex items-center gap-4">
                    <div className="flex -space-x-3">
                      <div className="h-10 w-10 rounded-full border-2 border-white bg-slate-300 dark:border-[#151d15] overflow-hidden">
                        <img src="https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=100" alt="Avatar" className="w-full h-full object-cover" />
                      </div>
                      <div className="h-10 w-10 rounded-full border-2 border-white bg-slate-400 dark:border-[#151d15] overflow-hidden">
                        <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100" alt="Avatar" className="w-full h-full object-cover" />
                      </div>
                      <div className="h-10 w-10 rounded-full border-2 border-white bg-slate-500 dark:border-[#151d15] overflow-hidden">
                        <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100" alt="Avatar" className="w-full h-full object-cover" />
                      </div>
                    </div>
                    <div>
                      <p className="text-sm font-bold">500+ Experts</p>
                      <p className="text-xs text-slate-500">Across 40+ Countries</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#4cae4f]/5 py-20 dark:bg-white/5">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="mb-16 text-center">
              <h2 className="font-serif text-3xl font-bold text-slate-900 dark:text-white lg:text-4xl">The WESOURCING Advantage</h2>
              <div className="mx-auto mt-4 h-1 w-20 bg-[#4cae4f] rounded-full"></div>
            </div>
            <div className="grid gap-8 md:grid-cols-3">
              <div className="group rounded-2xl bg-white p-8 transition-all hover:-translate-y-1 hover:shadow-xl dark:bg-[#151d15] border border-[#4cae4f]/10">
                <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#4cae4f]/10 text-[#4cae4f]">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className="mb-3 text-xl font-bold">Curated Network</h3>
                <p className="text-slate-600 dark:text-slate-400">We hand-select the top 5% of sourcing professionals. Each manager undergoes a rigorous multi-stage vetting process.</p>
              </div>
              <div className="group rounded-2xl bg-white p-8 transition-all hover:-translate-y-1 hover:shadow-xl dark:bg-[#151d15] border border-[#4cae4f]/10">
                <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#4cae4f]/10 text-[#4cae4f]">
                  <Globe className="w-6 h-6" />
                </div>
                <h3 className="mb-3 text-xl font-bold">Global Reach</h3>
                <p className="text-slate-600 dark:text-slate-400">Direct connections to local experts in key manufacturing hubs including Vietnam, India, Turkey, and Brazil.</p>
              </div>
              <div className="group rounded-2xl bg-white p-8 transition-all hover:-translate-y-1 hover:shadow-xl dark:bg-[#151d15] border border-[#4cae4f]/10">
                <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#4cae4f]/10 text-[#4cae4f]">
                  <Brain className="w-6 h-6" />
                </div>
                <h3 className="mb-3 text-xl font-bold">Domain Specific</h3>
                <p className="text-slate-600 dark:text-slate-400">Whether it's complex electronics or sustainable textiles, we match you with managers who know your industry niche.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="mb-12 flex flex-col items-end justify-between gap-4 md:flex-row">
              <div className="max-w-2xl">
                <h2 className="font-serif text-4xl font-bold text-slate-900 dark:text-white">Featured Experts</h2>
                <p className="mt-4 text-slate-600 dark:text-slate-400 text-lg">Work with proven leaders who have managed supply chains for some of the world's most recognizable brands.</p>
              </div>
              <Link to="/directory" className="group flex items-center gap-2 font-bold text-[#4cae4f]">
                See all experts
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { name: 'Elena Rodriguez', tags: ['Textiles', 'EU Sourcing'], image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=80&w=600' },
                { name: 'Sarah Jenkins', tags: ['Electronics', 'Supply Chain'], image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=600' },
                { name: 'Mei Lin', tags: ['Packaging', 'Sustainability'], image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=600' },
                { name: 'Ananya Patel', tags: ['Footwear', 'QC Specialist'], image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=600' }
              ].map((expert, i) => (
                <div key={i} className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm transition-all hover:shadow-md dark:bg-slate-900 border border-[#4cae4f]/10">
                  <div className="aspect-[3/4] w-full bg-slate-200 dark:bg-slate-800" style={{ backgroundImage: `url("${expert.image}")`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
                  </div>
                  <div className="flex flex-grow flex-col p-5">
                    <h4 className="text-lg font-bold">{expert.name}</h4>
                    <div className="mt-2 flex flex-wrap gap-2">
                      <span className="rounded-md bg-[#4cae4f]/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#4cae4f]">{expert.tags[0]}</span>
                      <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-600 dark:bg-slate-800">{expert.tags[1]}</span>
                    </div>
                    <Link to="/profile" className="mt-auto pt-5 text-sm font-bold text-[#4cae4f] hover:underline">View Profile</Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-12 lg:px-10 lg:py-24">
          <div className="relative overflow-hidden rounded-[2.5rem] bg-[#151d15] px-8 py-16 text-center text-white lg:py-24">
            <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, #4cae4f 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>
            <div className="relative z-10 mx-auto max-w-3xl">
              <h2 className="font-serif mb-6 text-4xl font-bold lg:text-5xl leading-tight">Ready to scale your sourcing with top female leadership?</h2>
              <p className="mb-10 text-lg text-slate-300">Join hundreds of global brands that trust WESOURCING for transparent, efficient, and ethical supply chain management.</p>
              <div className="flex flex-col justify-center gap-4 sm:flex-row">
                <button className="h-14 rounded-xl bg-[#4cae4f] px-10 text-lg font-bold transition-all hover:scale-105 active:scale-95">Get Started Today</button>
                <button className="h-14 rounded-xl border border-white/20 px-10 text-lg font-bold transition-all hover:bg-white/10">Contact Sales</button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-white py-12 dark:bg-slate-900">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col items-center justify-between gap-8 border-t border-slate-100 pt-12 dark:border-slate-800 md:flex-row">
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded bg-[#4cae4f] flex items-center justify-center text-white">
                <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" className="w-5 h-5">
                  <path d="M24 4C25.7818 14.2173 33.7827 22.2182 44 24C33.7827 25.7818 25.7818 33.7827 24 44C22.2182 33.7827 14.2173 25.7818 4 24C14.2173 22.2182 22.2182 14.2173 24 4Z" fill="currentColor"></path>
                </svg>
              </div>
              <span className="text-xl font-black tracking-tight">WESOURCING</span>
            </div>
            <p className="text-sm text-slate-500">© 2024 WESOURCING Global. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="text-slate-400 hover:text-[#4cae4f] transition-colors"><Share2 className="w-5 h-5" /></a>
              <a href="#" className="text-slate-400 hover:text-[#4cae4f] transition-colors"><LinkIcon className="w-5 h-5" /></a>
              <a href="#" className="text-slate-400 hover:text-[#4cae4f] transition-colors"><AtSign className="w-5 h-5" /></a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
