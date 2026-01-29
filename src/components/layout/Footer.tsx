import { Link } from "react-router-dom";
import { Facebook, Instagram, Twitter, Youtube, ArrowRight, ArrowUpRight, Cpu } from "lucide-react";

const socialLinks = [
  { icon: Facebook, href: "#" },
  { icon: Instagram, href: "#" },
  { icon: Twitter, href: "#" },
  { icon: Youtube, href: "#" },
];

export function Footer() {
  return (
    <footer className="bg-[#050505] text-white pt-24 pb-12 overflow-hidden relative border-t border-white/5">
      {/* Laser Scan Animation Line */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#E33E33] to-transparent opacity-50" />

      <div className="max-w-[1400px] mx-auto px-6 relative z-10">
        
        {/* UPPER COMMAND ROW */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-24 gap-12">
          <div className="space-y-6">
            <div className="flex items-center gap-3 text-[#E33E33]">
              <Cpu className="w-5 h-5 animate-pulse" />
              <span className="text-[10px] font-black uppercase tracking-[0.4em]">Node: BOM-HUB-01</span>
            </div>
            <h2 className="text-6xl md:text-8xl font-black tracking-tighter uppercase leading-[0.8]">
              Mumbai <br /> 
              <span className="text-zinc-800">Operations</span>
            </h2>
          </div>

          <div className="flex flex-col items-start lg:items-end gap-4">
            <div className="bg-zinc-900 border border-white/5 p-6 backdrop-blur-md">
              <div className="text-[10px] font-black uppercase tracking-widest text-zinc-500 mb-2">Live Inventory Feed</div>
              <div className="flex gap-8">
                <div>
                  <div className="text-2xl font-bold">142</div>
                  <div className="text-[9px] text-zinc-600 uppercase font-black">Available</div>
                </div>
                <div className="border-l border-zinc-800 pl-8">
                  <div className="text-2xl font-bold text-[#E33E33]">24</div>
                  <div className="text-[9px] text-zinc-600 uppercase font-black">Inbound</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* MAIN DATA GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 py-16 border-y border-white/5">
          
          {/* Mumbai HQ Address */}
          <div className="space-y-6">
            <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-600">Headquarters</h3>
            <div className="space-y-4">
              <p className="text-zinc-400 text-sm font-bold uppercase leading-relaxed tracking-tight">
                Level 12, Platina Tower <br />
                BKC, Bandra East <br />
                Mumbai, MH 400051
              </p>
              <div className="text-[10px] font-mono text-zinc-700">
                GEO: 19.0607° N, 72.8633° E
              </div>
            </div>
          </div>

          {/* Dummy Navigation */}
          <div className="space-y-6">
            <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-600">Quick Links</h3>
            <ul className="space-y-3 text-xs font-black uppercase tracking-widest text-zinc-500">
              <li><Link to="#" className="hover:text-[#E33E33] transition-colors">Digital Showroom</Link></li>
              <li><Link to="#" className="hover:text-[#E33E33] transition-colors">Sell Instantly</Link></li>
              <li><Link to="#" className="hover:text-[#E33E33] transition-colors">Consignment</Link></li>
              <li><Link to="#" className="hover:text-[#E33E33] transition-colors">Finance Node</Link></li>
            </ul>
          </div>

          {/* Dummy System Status */}
          <div className="space-y-6">
            <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-600">System Info</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center border-b border-zinc-900 pb-2">
                <span className="text-[10px] text-zinc-500 uppercase font-bold">Network</span>
                <span className="text-[10px] text-green-500 uppercase font-black">Encrypted</span>
              </div>
              <div className="flex justify-between items-center border-b border-zinc-900 pb-2">
                <span className="text-[10px] text-zinc-500 uppercase font-bold">Response</span>
                <span className="text-[10px] text-zinc-300 uppercase font-black">14ms</span>
              </div>
              <div className="flex justify-between items-center border-b border-zinc-900 pb-2">
                <span className="text-[10px] text-zinc-500 uppercase font-bold">Region</span>
                <span className="text-[10px] text-zinc-300 uppercase font-black">APAC-IND-BOM</span>
              </div>
            </div>
          </div>

          {/* Contact Node */}
          <div className="space-y-6">
            <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-600">Hotline</h3>
            <div className="space-y-4">
              <a href="tel:+912200000000" className="text-2xl font-black tracking-tighter hover:text-[#E33E33] transition-colors block">
                +91 22 4900 8800
              </a>
              <p className="text-zinc-600 text-[10px] uppercase font-black tracking-widest">
                Mon—Sat: 09:00 - 20:00 <br />
                Sun: Closed for Racing
              </p>
            </div>
          </div>
        </div>

        {/* COPYRIGHT & TOP */}
        <div className="pt-12 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex gap-8">
            {socialLinks.map((social, i) => (
              <a key={i} href={social.href} className="text-zinc-700 hover:text-white transition-all">
                <social.icon className="w-4 h-4" />
              </a>
            ))}
          </div>

          <p className="text-[9px] font-black uppercase tracking-[0.8em] text-zinc-800">
            © 2026 CARSOURCE / MUMBAI HQ / ALL RIGHTS RESERVED
          </p>

          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-4 text-[10px] font-black uppercase tracking-widest text-zinc-600 hover:text-white transition-colors"
          >
            Terminal Reset
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Background Ghost Text */}
      <div className="absolute -bottom-16 left-0 w-full text-center opacity-[0.03] pointer-events-none select-none">
        <h2 className="text-[20rem] font-black tracking-[ -0.05em] uppercase whitespace-nowrap">
          BOM-72.8633
        </h2>
      </div>
    </footer>
  );
}