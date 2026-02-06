import { Link, useLocation } from "wouter";
import { Menu, X, Facebook, Twitter, Instagram, Linkedin, ChevronRight, Mail, Phone, MapPin } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";

import logo from "@assets/SET_LOGO_1768507340247.png";

const NavLink = ({ href, children }: { href: string; children: React.ReactNode }) => {
  const [location] = useLocation();
  const isActive = location === href;
  
  return (
    <Link href={href}>
      <a className={`text-sm font-medium transition-colors hover:text-primary ${isActive ? "text-primary font-bold" : "text-gray-600"}`}>
        {children}
      </a>
    </Link>
  );
};

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? "bg-white/90 backdrop-blur-md shadow-sm py-4" : "bg-transparent py-6"}`}>
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <Link href="/">
          <a className="flex items-center gap-3 group">
            <div className="w-12 h-12 overflow-hidden rounded-lg bg-white p-1 shadow-sm transition-transform group-hover:scale-105">
              <img src={logo} alt="SET KENYA Logo" className="w-full h-full object-contain" />
            </div>
            <div className="flex flex-col">
              <span className={`text-lg font-heading font-bold tracking-tight leading-none ${isScrolled ? "text-gray-900" : "text-gray-900 lg:text-white"}`}>
                SET KENYA
              </span>
              <span className={`text-[10px] font-medium tracking-widest uppercase opacity-70 ${isScrolled ? "text-gray-600" : "text-gray-600 lg:text-white"}`}>
                Setting the Pace
              </span>
            </div>
          </a>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8">
          <div className={`flex gap-6 ${isScrolled ? "text-gray-900" : "text-white"}`}>
            <NavLink href="/">Home</NavLink>
            <NavLink href="/about">About Us</NavLink>
            <NavLink href="/programs">Programs</NavLink>
            <NavLink href="/impact">Impact</NavLink>
            <NavLink href="/news">News</NavLink>
            <NavLink href="/contact">Contact</NavLink>
          </div>
          <Link href="/get-involved">
            <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-white font-bold rounded-full px-8 shadow-lg hover:shadow-xl transition-all">
              Join the Movement
            </Button>
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="lg:hidden p-2 text-gray-900"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-white shadow-lg border-t animate-in slide-in-from-top-5">
          <div className="flex flex-col p-6 gap-4">
            <Link href="/"><a className="text-lg font-medium p-2 border-b" onClick={() => setIsOpen(false)}>Home</a></Link>
            <Link href="/about"><a className="text-lg font-medium p-2 border-b" onClick={() => setIsOpen(false)}>About Us</a></Link>
            <Link href="/programs"><a className="text-lg font-medium p-2 border-b" onClick={() => setIsOpen(false)}>Programs</a></Link>
            <Link href="/impact"><a className="text-lg font-medium p-2 border-b" onClick={() => setIsOpen(false)}>Impact</a></Link>
            <Link href="/news"><a className="text-lg font-medium p-2 border-b" onClick={() => setIsOpen(false)}>News</a></Link>
            <Link href="/contact"><a className="text-lg font-medium p-2 border-b" onClick={() => setIsOpen(false)}>Contact</a></Link>
            <Link href="/get-involved">
              <Button className="w-full bg-secondary text-white font-bold mt-4">Join the Movement</Button>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-white pt-20 pb-10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 overflow-hidden rounded-lg bg-white p-1">
                <img src={logo} alt="SET KENYA Logo" className="w-full h-full object-contain" />
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-heading font-bold leading-none">SET KENYA</span>
                <span className="text-[10px] font-medium tracking-widest uppercase text-slate-400">Setting the Pace</span>
              </div>
            </div>
            <p className="text-slate-400 mb-6 leading-relaxed">
              Empowering the next generation of Kenyan leaders through mentorship, governance, and capacity building.
            </p>
            <div className="flex gap-4">
              <a href="https://www.facebook.com/share/14DyVyJw9bx/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors"><Facebook size={18} /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors"><Twitter size={18} /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors"><Instagram size={18} /></a>
              <a href="https://www.linkedin.com/in/set-kenya-student-youth-empowerment-mentorship" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors"><Linkedin size={18} /></a>
            </div>
          </div>

          <div>
            <h4 className="font-heading font-bold text-lg mb-6 text-primary">Quick Links</h4>
            <ul className="space-y-4">
              <li><Link href="/about"><a className="text-slate-400 hover:text-white transition-colors flex items-center gap-2"><ChevronRight size={14} /> About Us</a></Link></li>
              <li><Link href="/programs"><a className="text-slate-400 hover:text-white transition-colors flex items-center gap-2"><ChevronRight size={14} /> Programs</a></Link></li>
              <li><Link href="/impact"><a className="text-slate-400 hover:text-white transition-colors flex items-center gap-2"><ChevronRight size={14} /> Our Impact</a></Link></li>
              <li><Link href="/get-involved"><a className="text-slate-400 hover:text-white transition-colors flex items-center gap-2"><ChevronRight size={14} /> Volunteer</a></Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-bold text-lg mb-6 text-primary">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-slate-400">
                <MapPin className="shrink-0 mt-1" size={18} />
                <span>P.O. Box 62000 - 00200, NAIROBI<br/>Juja Square</span>
              </li>
              <li className="flex items-center gap-3 text-slate-400">
                <Phone className="shrink-0" size={18} />
                <a href="tel:+254758276409" className="hover:text-white transition-colors">+254 758 276 409</a>
              </li>
              <li className="flex items-center gap-3 text-slate-400">
                <Mail className="shrink-0" size={18} />
                <span>setkenya@gmail.com</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-bold text-lg mb-6 text-primary">Newsletter</h4>
            <p className="text-slate-400 mb-4">Subscribe to get the latest updates on youth opportunities.</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Your email" 
                className="bg-white/10 border-none text-white placeholder:text-slate-500 rounded-md px-4 py-2 w-full focus:ring-1 focus:ring-primary"
              />
              <Button className="bg-primary hover:bg-primary/90 text-white">Go</Button>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500 text-sm">
          <p>&copy; {new Date().getFullYear()} Student Empowerment Team Kenya. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Navbar />
      <main className="flex-grow pt-0">{children}</main>
      <Footer />
    </div>
  );
};
