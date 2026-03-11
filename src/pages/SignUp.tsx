import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck } from 'lucide-react';

export default function SignUp() {
  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col bg-[#f6f7f6] dark:bg-[#151d15] text-slate-900 dark:text-slate-100 overflow-x-hidden font-sans">
      <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-[#4cae4f]/10 px-6 md:px-20 py-4 bg-white/80 dark:bg-[#151d15]/80 backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 text-[#4cae4f]">
            <svg fill="currentColor" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
              <path d="M24 4C25.7818 14.2173 33.7827 22.2182 44 24C33.7827 25.7818 25.7818 33.7827 24 44C22.2182 33.7827 14.2173 25.7818 4 24C14.2173 22.2182 22.2182 14.2173 24 4Z"></path>
            </svg>
          </div>
          <Link to="/" className="text-slate-900 dark:text-slate-100 text-xl font-extrabold tracking-tight">WESOURCING</Link>
        </div>
        <div className="flex items-center gap-4">
          <span className="hidden md:block text-sm font-medium text-slate-500">Need assistance?</span>
          <button className="flex min-w-[84px] cursor-pointer items-center justify-center rounded-lg h-10 px-5 bg-[#4cae4f]/10 text-[#4cae4f] text-sm font-bold hover:bg-[#4cae4f]/20 transition-all">
            Support
          </button>
        </div>
      </header>

      <main className="flex flex-1 justify-center py-12 px-4">
        <div className="flex flex-col max-w-[640px] flex-1 space-y-8">
          <div className="text-center space-y-3">
            <h1 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-slate-100 tracking-tight">Join the WESOURCING Elite Network</h1>
            <p className="text-slate-500 dark:text-slate-400 text-lg">Partner with the world's most innovative supply chain leaders.</p>
          </div>

          <div className="flex items-center justify-between px-2">
            <div className="flex flex-col items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-[#4cae4f] text-white flex items-center justify-center font-bold shadow-lg shadow-[#4cae4f]/20">1</div>
              <span className="text-xs font-bold text-[#4cae4f]">Account</span>
            </div>
            <div className="flex-1 h-[2px] mx-4 bg-[#4cae4f]/20 mb-6">
              <div className="h-full bg-[#4cae4f]/10 w-0"></div>
            </div>
            <div className="flex flex-col items-center gap-2 opacity-40">
              <div className="w-10 h-10 rounded-full border-2 border-slate-300 dark:border-slate-700 flex items-center justify-center font-bold">2</div>
              <span className="text-xs font-medium text-slate-500">Profile</span>
            </div>
            <div className="flex-1 h-[2px] mx-4 bg-slate-200 dark:bg-slate-800 mb-6"></div>
            <div className="flex flex-col items-center gap-2 opacity-40">
              <div className="w-10 h-10 rounded-full border-2 border-slate-300 dark:border-slate-700 flex items-center justify-center font-bold">3</div>
              <span className="text-xs font-medium text-slate-500">Portfolio</span>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-xl shadow-xl shadow-slate-200/50 dark:shadow-none border border-slate-100 dark:border-slate-800 overflow-hidden">
            <div className="h-48 w-full bg-cover bg-center relative" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800')" }}>
              <div className="absolute inset-0 bg-gradient-to-t from-white dark:from-slate-900 to-transparent"></div>
            </div>
            <div className="p-8 -mt-12 relative z-10">
              <div className="mb-8">
                <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">Step 1: Account Creation</h3>
                <p className="text-slate-500 text-sm mt-1">Start your application by securing your login credentials.</p>
              </div>
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Full Name</label>
                    <input className="rounded-lg border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 focus:ring-[#4cae4f] focus:border-[#4cae4f] outline-none p-2 border" placeholder="John Doe" type="text" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Professional Email</label>
                    <input className="rounded-lg border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 focus:ring-[#4cae4f] focus:border-[#4cae4f] outline-none p-2 border" placeholder="john@company.com" type="email" />
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Password</label>
                  <input className="rounded-lg border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 focus:ring-[#4cae4f] focus:border-[#4cae4f] outline-none p-2 border" placeholder="••••••••" type="password" />
                  <p className="text-[10px] text-slate-400">Must be at least 12 characters with 1 symbol.</p>
                </div>
                <div className="flex items-start gap-3 py-2">
                  <input className="mt-1 rounded border-slate-300 text-[#4cae4f] focus:ring-[#4cae4f]" type="checkbox" />
                  <label className="text-xs text-slate-500 leading-relaxed">
                    I agree to the <a className="text-[#4cae4f] hover:underline" href="#">Terms of Service</a> and <a className="text-[#4cae4f] hover:underline" href="#">Privacy Policy</a> regarding my professional data handling.
                  </label>
                </div>
                <div className="pt-4 flex flex-col gap-4">
                  <button className="w-full bg-[#4cae4f] text-white font-bold py-4 rounded-xl shadow-lg shadow-[#4cae4f]/30 hover:scale-[1.01] transition-transform active:scale-95 flex items-center justify-center gap-2" type="submit">
                    <span>Continue to Professional Profile</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <div className="flex items-center justify-center gap-2 text-sm text-slate-500">
                    <span>Already part of the network?</span>
                    <a className="font-bold text-slate-900 dark:text-slate-100 hover:text-[#4cae4f] transition-colors" href="#">Sign in</a>
                  </div>
                </div>
              </form>
            </div>
          </div>

          <div className="flex items-center gap-6 p-6 rounded-xl bg-[#4cae4f]/5 border border-[#4cae4f]/10">
            <div className="p-3 bg-[#4cae4f]/20 rounded-full text-[#4cae4f]">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-900 dark:text-slate-100">Enterprise Grade Security</p>
              <p className="text-xs text-slate-500">Your application and professional data are encrypted with AES-256 standard.</p>
            </div>
          </div>
        </div>
      </main>

      <footer className="py-8 px-6 text-center text-slate-400 text-xs">
        <p>© 2024 WESOURCING Global Logistics. All professional rights reserved.</p>
      </footer>
    </div>
  );
}
