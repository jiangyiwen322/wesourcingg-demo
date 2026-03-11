import { Link } from 'react-router-dom';
import { Search, Filter, MapPin, Verified, Globe } from 'lucide-react';

export default function Directory() {
  return (
    <div className="relative flex min-h-screen w-full flex-col bg-[#f6f7f6] dark:bg-[#151d15] font-sans text-slate-900 dark:text-slate-100 antialiased">
      <header className="sticky top-0 z-50 w-full border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-[#151d15]/80 backdrop-blur-md px-6 lg:px-20 py-4">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <div className="flex items-center gap-12">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#4cae4f] text-white">
                <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" className="w-6 h-6">
                  <path d="M24 4C25.7818 14.2173 33.7827 22.2182 44 24C33.7827 25.7818 25.7818 33.7827 24 44C22.2182 33.7827 14.2173 25.7818 4 24C14.2173 22.2182 22.2182 14.2173 24 4Z" fill="currentColor"></path>
                </svg>
              </div>
              <Link to="/" className="text-xl font-bold tracking-tight text-slate-900 dark:text-white uppercase">WESOURCING</Link>
            </div>
            <nav className="hidden md:flex items-center gap-8">
              <Link to="/directory" className="text-sm font-semibold text-[#4cae4f]">Directory</Link>
              <a href="#" className="text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-[#4cae4f] transition-colors">Services</a>
              <a href="#" className="text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-[#4cae4f] transition-colors">Case Studies</a>
              <a href="#" className="text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-[#4cae4f] transition-colors">About</a>
            </nav>
          </div>
          <div className="flex items-center gap-6">
            <div className="relative hidden sm:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
              <input className="h-10 w-64 rounded-xl border-none bg-slate-100 dark:bg-slate-800 pl-10 pr-4 text-sm focus:ring-2 focus:ring-[#4cae4f] transition-all" placeholder="Search experts..." type="text" />
            </div>
            <button className="rounded-xl bg-[#4cae4f] px-6 py-2.5 text-sm font-bold text-white hover:opacity-90 transition-opacity">
              Sign In
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-7xl grow flex-col gap-8 px-6 lg:px-20 py-12">
        <section className="flex flex-col gap-4">
          <h1 className="font-serif text-4xl md:text-6xl text-slate-900 dark:text-white leading-tight">
            Explore our <span className="italic text-[#4cae4f]">Curated Network</span>
          </h1>
          <p className="max-w-2xl text-lg text-slate-600 dark:text-slate-400">
            Connect with world-class sourcing managers and supply chain specialists globally. 
            A directory built for high-end procurement.
          </p>
        </section>

        <div className="flex flex-col lg:flex-row gap-12">
          <aside className="w-full lg:w-64 shrink-0 space-y-8">
            <div className="space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400">Filters</h3>
              <div className="space-y-6">
                <div className="space-y-3">
                  <label className="flex items-center gap-2 text-sm font-semibold">
                    <Filter className="text-[#4cae4f] w-5 h-5" />
                    Category
                  </label>
                  <div className="flex flex-col gap-2">
                    {['Apparel', 'Tech Hardware', 'Furniture'].map((cat, i) => (
                      <label key={cat} className="flex items-center gap-3 cursor-pointer group">
                        <input type="checkbox" defaultChecked={i === 0} className="rounded border-slate-300 text-[#4cae4f] focus:ring-[#4cae4f] dark:bg-slate-800" />
                        <span className="text-sm text-slate-600 dark:text-slate-400 group-hover:text-[#4cae4f] transition-colors">{cat}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="flex items-center gap-2 text-sm font-semibold">
                    <Globe className="text-[#4cae4f] w-5 h-5" />
                    Language
                  </label>
                  <select className="w-full rounded-xl border-none bg-slate-100 dark:bg-slate-800 text-sm focus:ring-2 focus:ring-[#4cae4f]">
                    <option>English</option>
                    <option>Mandarin</option>
                    <option>Spanish</option>
                    <option>French</option>
                  </select>
                </div>

                <div className="space-y-3">
                  <label className="flex items-center gap-2 text-sm font-semibold">
                    <MapPin className="text-[#4cae4f] w-5 h-5" />
                    Region
                  </label>
                  <div className="flex flex-wrap gap-2">
                    <button className="rounded-full bg-[#4cae4f]/10 px-3 py-1 text-xs font-medium text-[#4cae4f] border border-[#4cae4f]/20">All Regions</button>
                    <button className="rounded-full bg-white dark:bg-slate-800 px-3 py-1 text-xs font-medium text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700">Asia</button>
                    <button className="rounded-full bg-white dark:bg-slate-800 px-3 py-1 text-xs font-medium text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700">Europe</button>
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="flex items-center gap-2 text-sm font-semibold">
                    <svg className="text-[#4cae4f] w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
                    Experience
                  </label>
                  <input type="range" min="0" max="20" defaultValue="10" className="w-full accent-[#4cae4f]" />
                  <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase">
                    <span>0 Years</span>
                    <span>20+ Years</span>
                  </div>
                </div>
              </div>
            </div>
            <button className="w-full rounded-xl border border-[#4cae4f] text-[#4cae4f] py-3 text-sm font-bold hover:bg-[#4cae4f] hover:text-white transition-all">
              Reset All Filters
            </button>
          </aside>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 grow pb-20">
            {[
              { name: 'Alexander Chen', location: 'Shanghai, China', desc: 'Specializing in high-volume apparel manufacturing and sustainable supply chain ethics.', tags: ['Apparel', 'Sustainability', '12y Exp'], image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=600', top: true },
              { name: 'Elena Rodriguez', location: 'Madrid, Spain', desc: 'Global supply chain expert with a focus on luxury leather goods and European distribution.', tags: ['Luxury', 'Logistics', '8y Exp'], image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=80&w=600' },
              { name: 'Marcus Thorne', location: 'London, UK', desc: 'Hardware specialist driving innovation in wearable tech components and smart devices.', tags: ['Tech', 'Hardware', '15y Exp'], image: 'https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&q=80&w=600' },
              { name: 'Sienna Williams', location: 'San Francisco, USA', desc: 'Expert in high-end office furniture production and bespoke interior design sourcing.', tags: ['Furniture', 'Design', '10y Exp'], image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=600' },
              { name: 'David Park', location: 'Seoul, South Korea', desc: 'Connecting global brands with cutting-edge South Korean electronics manufacturers.', tags: ['Electronics', 'Tech', '14y Exp'], image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=600' },
              { name: 'Isabella Vici', location: 'Milan, Italy', desc: 'Curating exquisite textile solutions and luxury fashion manufacturing partnerships.', tags: ['Textiles', 'Luxury', '9y Exp'], image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=600' }
            ].map((expert, i) => (
              <div key={i} className="group flex flex-col bg-white dark:bg-slate-900 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 dark:border-slate-800">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <img src={expert.image} alt={expert.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  {expert.top && (
                    <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full flex items-center gap-1 shadow-sm">
                      <Verified className="text-[#4cae4f] w-3 h-3" />
                      <span className="text-[10px] font-bold uppercase tracking-tight text-slate-900">Top Expert</span>
                    </div>
                  )}
                </div>
                <div className="p-6 flex flex-col gap-4">
                  <div>
                    <Link to="/profile">
                      <h3 className="font-serif text-2xl text-slate-900 dark:text-white group-hover:text-[#4cae4f] transition-colors leading-none">{expert.name}</h3>
                    </Link>
                    <div className="flex items-center gap-1 mt-2 text-slate-500 text-xs">
                      <MapPin className="w-3 h-3" />
                      {expert.location}
                    </div>
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-2 italic">
                    {expert.desc}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {expert.tags.map(tag => (
                      <span key={tag} className="px-2 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-[10px] font-bold text-slate-500 uppercase tracking-wider">{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      <footer className="mt-auto border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 px-6 lg:px-20 py-12">
        <div className="mx-auto max-w-7xl flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded bg-[#4cae4f] flex items-center justify-center text-white">
                <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" className="w-5 h-5">
                  <path d="M24 4C25.7818 14.2173 33.7827 22.2182 44 24C33.7827 25.7818 25.7818 33.7827 24 44C22.2182 33.7827 14.2173 25.7818 4 24C14.2173 22.2182 22.2182 14.2173 24 4Z" fill="currentColor"></path>
                </svg>
              </div>
              <span className="font-bold tracking-tight uppercase">WESOURCING</span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">© 2024 WESOURCING Network. All rights reserved.</p>
          </div>
          <div className="flex gap-8">
            <a href="#" className="text-xs font-bold uppercase tracking-widest text-slate-500 hover:text-[#4cae4f]">LinkedIn</a>
            <a href="#" className="text-xs font-bold uppercase tracking-widest text-slate-500 hover:text-[#4cae4f]">Instagram</a>
            <a href="#" className="text-xs font-bold uppercase tracking-widest text-slate-500 hover:text-[#4cae4f]">Privacy</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
