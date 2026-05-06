import { Link, useLocation } from "react-router-dom";
import { Menu, X, MessageCircle } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Logo } from "./Logo";

const navItems = [
  { label: "THE METHOD", path: "/the-method" },
  { label: "PERFORMANCE", path: "/performance" },
  { label: "REPAIR", path: "/repair" },
  { label: "AUTOPSIES", path: "/autopsies" },
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isHeroPage = ['/', '/performance', '/repair', '/the-method', '/the-diagnostic-stack'].includes(location.pathname);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
        isHeroPage && !scrolled ? "theme-inverse bg-transparent border-transparent h-24 md:h-32" : 
        scrolled ? "bg-bg-primary/80 backdrop-blur-xl border-border-hairline h-20 text-text-primary" : "bg-bg-primary border-transparent h-24 md:h-32 text-text-primary"
      }`}
    >
      <div className="max-w-[1920px] w-full mx-auto h-full px-5 md:px-10 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-4 group">
          <Logo className="w-16 h-auto text-text-primary group-hover:text-text-primary/80 transition-colors" />
          <span className="font-display text-[26px] md:text-[32px] tracking-tighter text-text-primary uppercase mt-1">DRIVERMADE</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-12 h-full">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`font-display text-[16px] md:text-[18px] tracking-[0.08em] transition-all relative flex items-center h-full pt-1 uppercase group ${
                location.pathname === item.path ? "text-text-primary" : "text-text-muted hover:text-text-primary"
              }`}
            >
              {item.label}
              
              {/* Inactive Hover Line */}
              {location.pathname !== item.path && (
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
              )}
              
              {/* Active Line (motion layoutId for magic move) */}
              {location.pathname === item.path && (
                <motion.div 
                  layoutId="nav-active"
                  className="absolute top-0 left-0 right-0 h-[2px] bg-accent"
                />
              )}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-6 mt-1">
          <a 
            href="https://wa.me/971000000000" 
            className="p-3 border border-border-hairline hover:border-accent transition-colors hidden md:flex"
            aria-label="WhatsApp"
          >
            <MessageCircle className="w-5 h-5 text-accent" />
          </a>
          <button className="text-text-muted text-[13px] font-mono hover:text-text-primary transition-colors hidden md:block tracking-widest uppercase">
            EN <span className="opacity-40">| AR</span>
          </button>

          {/* Mobile Toggle */}
          <button 
            className="lg:hidden p-2 text-text-primary border border-border-hairline"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.3 }}
            className="fixed inset-0 bg-bg-primary z-50 flex flex-col p-10 lg:hidden"
          >
            <div className="flex justify-between items-center mb-16 mt-2">
              <div className="flex items-center gap-3">
                <Logo className="w-10 h-auto text-text-primary" />
                <span className="font-display text-[26px] tracking-tighter uppercase">DRIVERMADE</span>
              </div>
              <button className="border border-border-hairline p-2" onClick={() => setIsMenuOpen(false)}><X className="w-6 h-6" /></button>
            </div>
            <div className="flex flex-col gap-8">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsMenuOpen(false)}
                  className="font-display text-[40px] tracking-normal text-text-primary uppercase text-left w-full border-b border-border-hairline pb-4"
                >
                  {item.label}
                </Link>
              ))}
            </div>
            <div className="mt-auto flex flex-col gap-6">
              <a 
                href="https://wa.me/971000000000"
                className="flex items-center justify-center gap-3 bg-[#25D366] text-text-primary py-5 font-display text-[20px] uppercase"
              >
                <MessageCircle fill="currentColor" className="w-5 h-5" /> WHATSAPP THE BENCH
              </a>
              <button className="text-text-muted text-[13px] tracking-widest font-mono text-center">
                ENGLISH | <span className="opacity-40">ARABIC (COMING SOON)</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
