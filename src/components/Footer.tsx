import { Link } from "react-router-dom";
import { MessageCircle, Phone, MapPin, Mail, Instagram, ArrowRight } from "lucide-react";
import { Logo } from "./Logo";

export default function Footer() {
  return (
    <footer className="bg-bg-primary border-t border-border-hairline blueprint-grid theme-inverse">
      <div className="max-w-[1920px] mx-auto border-x border-border-hairline">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-border-hairline">
          
          {/* Main Identifier */}
          <div className="p-10 md:p-16 flex flex-col justify-between min-h-[400px]">
             <div>
                <div className="flex items-center gap-4 mb-4">
                  <Logo className="w-16 h-auto text-text-primary" />
                  <span className="font-display text-[40px] md:text-[56px] tracking-tighter text-text-primary uppercase leading-[0.9]">DRIVERMADE</span>
                </div>
                <p className="font-mono text-[13px] text-text-muted mt-6 opacity-60 tracking-widest uppercase">PRECISION AUTOMOTIVE ENGINEERING</p>
             </div>
             <div className="space-y-1 text-text-muted text-[13px] font-mono leading-relaxed mt-10">
                <p>MUSAFFAH MXX, ABU DHABI</p>
                <p>UNITED ARAB EMIRATES</p>
                <div className="h-px w-10 bg-border-hairline my-6" />
                <p>SAT – THU</p>
                <p>09:00 – 18:00</p>
             </div>
          </div>

          {/* The Method */}
          <div className="p-10 md:p-16 flex flex-col min-h-[400px]">
            <h4 className="font-display text-[20px] tracking-widest text-text-primary uppercase mb-6 pb-4 border-b border-border-hairline">THE METHOD</h4>
            <p className="font-body text-[14px] leading-relaxed text-text-muted mb-8 pr-4">The Method has four underlying principles. They don't change between repair and performance work — but the language we use to describe them does.</p>
            <div className="flex-grow flex gap-8">
              <div className="w-1/2 flex flex-col justify-between">
                <span className="font-mono text-[10px] text-text-muted uppercase tracking-widest mb-4">REPAIR</span>
                {[
                  { n: "01", t: "DIAGNOSE" },
                   { n: "02", t: "DOCUMENT" },
                   { n: "03", t: "INTERVENE" },
                   { n: "04", t: "VERIFY" }
                ].map((step, i) => (
                  <div key={i} className="flex gap-4 group cursor-default items-center">
                    <span className="font-mono text-[11px] text-accent opacity-50">{step.n}</span>
                    <span className="text-[13px] uppercase tracking-widest font-display text-text-muted">{step.t}</span>
                  </div>
                ))}
              </div>
              
              <div className="w-1/2 flex flex-col justify-between">
                <span className="font-mono text-[10px] text-text-muted uppercase tracking-widest mb-4">PERFORMANCE</span>
                {[
                   { n: "01", t: "BASELINE" },
                   { n: "02", t: "SPECIFY" },
                   { n: "03", t: "BUILD" },
                   { n: "04", t: "VERIFY" }
                ].map((step, i) => (
                  <div key={i} className="flex gap-4 group cursor-default items-center">
                    <span className="font-mono text-[11px] text-accent opacity-50">{step.n}</span>
                    <span className="text-[13px] uppercase tracking-widest font-display text-text-muted">{step.t}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Directory */}
          <div className="p-10 md:p-16 flex flex-col min-h-[400px]">
            <h4 className="font-display text-[20px] tracking-widest text-text-primary uppercase mb-10 pb-4 border-b border-border-hairline">DIRECTORY</h4>
            <ul className="space-y-6 font-display tracking-widest text-[16px] text-text-muted uppercase flex-grow">
              <li><Link to="/the-file-you-own" className="flex items-center justify-between hover:text-text-primary transition-colors group">THE FILE YOU OWN <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all text-accent" /></Link></li>
              <li><Link to="/the-diagnostic-stack" className="flex items-center justify-between hover:text-text-primary transition-colors group">THE DIAGNOSTIC STACK <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all text-accent" /></Link></li>
              <li><Link to="/refused-jobs" className="flex items-center justify-between hover:text-text-primary transition-colors group">REFUSED JOBS <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all text-accent" /></Link></li>
              <li><Link to="/autopsies" className="flex items-center justify-between hover:text-text-primary transition-colors group">ENGINEERING AUTOPSIES <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all text-accent" /></Link></li>
            </ul>
          </div>

          {/* Communications */}
          <div className="p-10 md:p-16 flex flex-col min-h-[400px] bg-bg-elevated relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 font-mono text-[10px] opacity-20 text-accent">T-COM_ACTIVE</div>
            <h4 className="font-display text-[20px] tracking-widest text-text-primary uppercase mb-10 pb-4 border-b border-border-hairline">COMMUNICATIONS</h4>
            <div className="space-y-8 flex-grow">
              <a href="tel:+971500000000" className="flex items-center gap-4 text-text-muted hover:text-text-primary transition-colors group">
                <div className="w-10 h-10 border border-border-hairline flex items-center justify-center group-hover:border-accent transition-colors"><Phone className="w-4 h-4 text-accent group-hover:text-text-primary" /></div>
                <span className="font-mono text-[13px] tracking-widest">+971 50 123 4567</span>
              </a>
              <a href="https://wa.me/971501234567" className="flex items-center gap-4 text-text-muted hover:text-text-primary transition-colors group">
                <div className="w-10 h-10 border border-[#25D366]/30 bg-[#25D366]/5 flex items-center justify-center group-hover:border-[#25D366] group-hover:bg-[#25D366] transition-colors"><MessageCircle className="w-4 h-4 text-[#25D366] group-hover:text-text-primary" /></div>
                <span className="font-mono text-[13px] tracking-widest uppercase">WhatsApp The Bench</span>
              </a>
              <a href="mailto:bench@drivermade.ae" className="flex items-center gap-4 text-text-muted hover:text-text-primary transition-colors group">
                <div className="w-10 h-10 border border-border-hairline flex items-center justify-center group-hover:border-accent transition-colors"><Mail className="w-4 h-4 text-accent group-hover:text-text-primary" /></div>
                <span className="font-mono text-[13px] tracking-widest uppercase underline underline-offset-4">bench@drivermade.ae</span>
              </a>
            </div>
          </div>
        </div>

        {/* Global Footer Bottom */}
        <div className="border-t border-border-hairline p-6 md:px-16 flex flex-col md:flex-row items-center justify-between gap-6 bg-black">
          <p className="font-mono text-[11px] text-text-muted/40 tracking-[0.3em] uppercase">
            DRIVERMADE © 2026 · ALL RIGHTS RESERVED
          </p>
          <div className="flex items-center gap-8">
            <Instagram className="w-4 h-4 text-text-muted hover:text-text-primary cursor-pointer transition-colors" />
            <Link to="/privacy" className="font-mono text-[11px] text-text-muted/40 hover:text-text-primary transition-colors uppercase tracking-[0.2em]">PRIVACY POLICY</Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
