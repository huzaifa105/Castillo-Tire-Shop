import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Phone, MapPin, Clock, Instagram, Facebook } from "lucide-react";
import { cn } from "@/src/lib/utils";

interface Config {
  businessName: string;
  location: string;
  year: number;
}

const NavLink = ({ to, children, onClick }: { to: string; children: React.ReactNode; onClick?: () => void }) => {
  const location = useLocation();
  const isActive = location.pathname === to;

  return (
    <Link
      to={to}
      onClick={onClick}
      className={cn(
        "text-sm font-display uppercase tracking-wider transition-colors hover:text-brand-blue",
        isActive ? "text-brand-blue font-bold underline decoration-2 underline-offset-4" : "text-brand-charcoal"
      )}
    >
      {children}
    </Link>
  );
};

export default function Layout({ children }: { children: React.ReactNode }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [config, setConfig] = useState<Config | null>(null);

  useEffect(() => {
    fetch("/api/config")
      .then((res) => res.json())
      .then(setConfig)
      .catch(console.error);
  }, []);

  return (
    <div className="min-h-screen flex flex-col selection:bg-brand-blue/30">
      {/* Top Bar */}
      <div className="bg-brand-charcoal text-white py-2 px-4 text-xs font-medium">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex gap-4 items-center">
            <span className="flex items-center gap-1"><Phone size={14} className="text-brand-blue" /> (903) 555-0123</span>
            <span className="hidden sm:flex items-center gap-1"><MapPin size={14} className="text-brand-blue" /> Commerce, TX</span>
          </div>
          <div className="flex gap-4 items-center">
            <span className="hidden md:flex items-center gap-1"><Clock size={14} className="text-brand-blue" /> Mon - Sat: 8AM - 6PM</span>
            <div className="flex gap-2">
              <Facebook size={14} className="hover:text-brand-blue cursor-pointer transition-colors" />
              <Instagram size={14} className="hover:text-brand-blue cursor-pointer transition-colors" />
            </div>
          </div>
        </div>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b-2 border-brand-charcoal/10 backdrop-blur-sm bg-opacity-90">
        <nav className="max-w-7xl mx-auto px-4 h-20 flex justify-between items-center">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="bg-brand-blue p-2 rounded-lg retro-shadow transform group-hover:-rotate-3 transition-transform">
              <div className="w-10 h-10 border-4 border-white rounded-full flex items-center justify-center text-white font-bold text-xl uppercase italic">
                C
              </div>
            </div>
            <div>
              <h1 className="text-xl md:text-2xl font-display font-bold leading-none tracking-tighter uppercase whitespace-pre-line">
                Castillo<br /><span className="text-brand-blue">Tire Shop</span>
              </h1>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex gap-8 items-center">
            <NavLink to="/">Home</NavLink>
            <NavLink to="/services">Services</NavLink>
            <NavLink to="/about">About</NavLink>
            <NavLink to="/financing">Financing</NavLink>
            <NavLink to="/contact">Contact</NavLink>
            <Link to="/booking" className="bg-brand-blue text-white px-6 py-2.5 rounded-lg font-display uppercase tracking-widest text-sm retro-shadow hover:translate-y-[-2px] active:translate-y-[1px] transition-all">
              Book Now
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="lg:hidden p-2 text-brand-charcoal"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </nav>

        {/* Mobile Nav */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-white border-b-2 border-brand-charcoal/10 overflow-hidden"
            >
              <div className="flex flex-col gap-4 p-6 items-center">
                <NavLink to="/" onClick={() => setIsMenuOpen(false)}>Home</NavLink>
                <NavLink to="/services" onClick={() => setIsMenuOpen(false)}>Services</NavLink>
                <NavLink to="/about" onClick={() => setIsMenuOpen(false)}>About</NavLink>
                <NavLink to="/financing" onClick={() => setIsMenuOpen(false)}>Financing</NavLink>
                <NavLink to="/contact" onClick={() => setIsMenuOpen(false)}>Contact</NavLink>
                <Link to="/booking" onClick={() => setIsMenuOpen(false)} className="w-full text-center bg-brand-blue text-white px-6 py-3 rounded-lg font-display uppercase tracking-widest text-sm">
                  Book Now
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-brand-charcoal text-white pt-16 pb-8 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 bg-brand-blue rounded flex items-center justify-center text-white font-bold text-lg italic">C</div>
              <h2 className="text-xl font-display font-bold uppercase italic">Castillo Tire</h2>
            </div>
            <p className="text-zinc-400 text-sm leading-relaxed mb-6">
              Providing Commerce, Texas with quality new and used tires since 2012. Our retro auto-shop feel meets modern service standards.
            </p>
            <div className="flex gap-4">
              <Facebook className="text-zinc-500 hover:text-brand-blue cursor-pointer transition-colors" />
              <Instagram className="text-zinc-500 hover:text-brand-blue cursor-pointer transition-colors" />
            </div>
          </div>

          <div>
            <h3 className="font-display font-bold uppercase tracking-widest mb-6 text-brand-blue">Quick Links</h3>
            <ul className="space-y-3 text-sm text-zinc-400">
              <li><Link to="/services" className="hover:text-brand-off-white transition-colors">Our Services</Link></li>
              <li><Link to="/about" className="hover:text-brand-off-white transition-colors">Business Story</Link></li>
              <li><Link to="/financing" className="hover:text-brand-off-white transition-colors">Financing Plans</Link></li>
              <li><Link to="/booking" className="hover:text-brand-off-white transition-colors">Schedule Appointment</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-display font-bold uppercase tracking-widest mb-6 text-brand-blue">Find Us</h3>
            <ul className="space-y-4 text-sm text-zinc-400">
              <li className="flex gap-3">
                <MapPin size={18} className="text-brand-blue shrink-0" />
                <span>1234 Park St, Commerce, TX 75428</span>
              </li>
              <li className="flex gap-3">
                <Phone size={18} className="text-brand-blue shrink-0" />
                <span>(903) 555-0123</span>
              </li>
              <li className="flex gap-3">
                <Clock size={18} className="text-brand-blue shrink-0" />
                <div>
                  <p>Mon - Sat: 8:00 AM - 6:00 PM</p>
                  <p>Sun: Closed</p>
                </div>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display font-bold uppercase tracking-widest mb-6 text-brand-blue">Newsletter</h3>
            <p className="text-sm text-zinc-400 mb-4">Get seasonal maintenance tips and offers.</p>
            <form className="flex gap-2">
              <input 
                type="email" 
                placeholder="Your email" 
                className="bg-zinc-800 border border-zinc-700 rounded px-3 py-2 text-sm w-full focus:outline-none focus:border-brand-blue" 
              />
              <button className="bg-brand-blue px-3 py-2 rounded text-xs font-display uppercase font-bold text-white">Join</button>
            </form>
          </div>
        </div>

        <div className="max-w-7xl mx-auto pt-8 border-t border-zinc-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-zinc-500 uppercase tracking-widest">
          <p>© {config?.year || new Date().getFullYear()} {config?.businessName || "Castillo Tire Shop"}. All rights reserved.</p>
          <p>Developed by <span className="text-white/40">Serwizen.</span></p>
        </div>
      </footer>
    </div>
  );
}
