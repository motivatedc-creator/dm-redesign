import React, { ReactNode, useState, useEffect } from "react";
import { ArrowRight, Loader2 } from "lucide-react";
import { motion } from "motion/react";

/* --- GLOBAL BACKGROUND --- */
export function BackgroundGrid() {
  return (
    <div className="fixed inset-0 z-[-50] pointer-events-none overflow-hidden bg-bg-primary">
      {/* Noise Texture */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noise%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.85%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noise)%22 opacity=%220.6%22/%3E%3C/svg%3E')] opacity-[0.4] mix-blend-multiply" />
      
      {/* Blueprint Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.04)_1px,transparent_1px)] bg-[size:64px_64px]" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.02)_1px,transparent_1px)] bg-[size:16px_16px]" />

      {/* Animated Scanlines (Clinical, Flat) */}
      <motion.div
        animate={{ top: ['-5%', '105%'] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
        className="absolute left-0 right-0 h-[1px] bg-accent/30"
      />
      <motion.div
        animate={{ left: ['105%', '-5%'] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
        className="absolute top-0 bottom-0 w-[1px] bg-text-primary/10"
      />
    </div>
  );
}

/* --- DYNAMIC TELEMETRY TEXT --- */
export function LiveTelemetry({ reference = "ACTIVE_DIAGNOSTIC" }: { reference?: string }) {
  const [time, setTime] = useState("");
  
  useEffect(() => {
    const updateTime = () => {
      const d = new Date();
      setTime(`${d.toISOString().slice(0,10)} · ${d.toISOString().slice(11,19)}`);
    };
    updateTime();
    const i = setInterval(updateTime, 1000);
    return () => clearInterval(i);
  }, []);

  return (
    <div className="font-mono text-accent text-[13px] tracking-[0.2em] uppercase flex items-center gap-4">
      <div className="w-2 h-2 bg-accent animate-pulse" />
      {time} · DM-0435 · {reference}
    </div>
  );
}

/* --- OSCILLOSCOPE ANIMATION --- */
export function Oscilloscope() {
  return (
    <div className="w-full h-full relative overflow-hidden flex items-center border-y border-border-hairline bg-bg-primary/80">
       <svg className="w-[200%] h-full opacity-100" preserveAspectRatio="none" viewBox="0 0 1000 100">
         <motion.path 
           d="M0,50 L50,50 L60,20 L70,80 L80,50 L200,50 L210,-10 L220,110 L230,50 L350,50 L360,30 L370,70 L380,50 L500,50 L550,50 L560,20 L570,80 L580,50 L700,50 L710,-10 L720,110 L730,50 L850,50 L860,30 L870,70 L880,50 L1000,50" 
           stroke="var(--color-accent)" 
           strokeWidth="2"
           fill="none" 
           initial={{ x: 0 }}
           animate={{ x: "-50%" }}  
           transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
         />
         <line x1="0" y1="50" x2="1000" y2="50" stroke="var(--color-border-hairline)" strokeWidth="1" strokeDasharray="4 4" />
       </svg>
       {/* Inner Sub-Grid */}
       <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.05)_1px,transparent_1px)] bg-[size:10%_20px]" />
    </div>
  );
}

/* --- STATIC COMPONENTS --- */
interface ButtonProps {
  variant?: "primary" | "secondary" | "whatsapp" | "tertiary" | "icon";
  children?: ReactNode;
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
  loading?: boolean;
  type?: "button" | "submit" | "reset";
  icon?: ReactNode;
}

export function Button({
  variant = "primary",
  children,
  onClick,
  className = "",
  disabled = false,
  loading = false,
  type = "button",
  icon,
}: ButtonProps) {
  const base = "relative px-8 py-4 font-display uppercase tracking-widest text-[16px] transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed group flex items-center justify-center gap-2 border flex-shrink-0";
  
  const variants = {
    primary: "bg-text-primary text-bg-primary border-text-primary hover:bg-accent hover:text-bg-elevated hover:border-accent",
    secondary: "bg-bg-elevated text-text-primary border-border-hairline hover:bg-border-hairline hover:text-text-primary transition-colors duration-300",
    whatsapp: "bg-[#25D366] text-bg-elevated border-[#25D366] hover:bg-[#1EBE5D] hover:border-[#1EBE5D] hover:text-bg-elevated transition-colors duration-200",
    tertiary: "border-transparent px-0 bg-transparent text-accent hover:text-accent-hover hover:underline hover:underline-offset-8 normal-case font-body text-xl tracking-normal p-0 h-auto flex-shrink-0",
    icon: "p-2 w-12 h-12 aspect-square border-border-hairline hover:border-accent flex items-center justify-center bg-bg-elevated",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`overflow-hidden ${base} ${variants[variant]} ${className}`}
    >
      {/* Accent Reveal on Hover for primary */}
      {variant === "primary" && (
        <div 
          className="absolute top-[-2px] left-0 right-0 h-[2px] bg-accent group-hover:top-0 transition-all duration-200 z-10"
        />
      )}
      
      {loading ? (
        <div className="flex items-center gap-2 font-mono text-[12px]">...</div>
      ) : (
        <span className="relative z-10 flex items-center gap-2">
          {icon && <span>{icon}</span>}
          {children}
          {variant === "tertiary" && <ArrowRight className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-2" />}
        </span>
      )}
    </button>
  );
}

interface DataBlockProps {
  label: string;
  value: string;
  subValue?: string;
  type?: "stat" | "fault" | "telemetry";
  status?: "normal" | "warning" | "verified";
}

export function DataBlock({ label, value, subValue, type = "stat", status = "normal" }: DataBlockProps) {
  if (type === "fault") {
    return (
      <div className="bg-bg-elevated border-l-4 border-signal p-4 flex flex-col md:flex-row md:items-center gap-3">
        <span className="font-mono text-signal font-bold text-lg">{label}</span>
        <span className="font-mono text-text-primary text-sm">{value}</span>
        <span className="font-mono text-text-muted text-sm uppercase">{subValue}</span>
      </div>
    );
  }

  if (type === "stat") {
    return (
      <div className="border border-border-hairline p-8 flex flex-col justify-between bg-bg-primary hover:border-accent/50 transition-colors duration-300 relative group overflow-hidden">
        <div className="absolute inset-0 bg-accent/0 group-hover:bg-accent/5 transition-colors duration-300 pointer-events-none" />
        <span className="font-mono text-[13px] text-text-muted uppercase tracking-[0.2em] mb-6 relative z-10">{label}</span>
        <div className="space-y-1 relative z-10">
          <div className="font-mono text-4xl md:text-5xl lg:text-[56px] text-text-primary leading-none tracking-tight">{value}</div>
          {subValue && (
            <div className="font-mono text-[16px] text-text-muted line-through pt-2">was {subValue}</div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="font-mono text-xs text-text-muted leading-relaxed">
      <span className="text-accent">{label}</span> {value}
    </div>
  );
}

export function SectionHeader({ eyebrow, title, subline, align = "left", light = false }: { eyebrow: string, title: string, subline?: string, align?: "left" | "center", light?: boolean }) {
  return (
    <div className={`mb-16 ${align === "center" ? "text-center mx-auto max-w-4xl" : "max-w-3xl"}`}>
      <div className={`flex items-center gap-4 mb-6 ${align === "center" ? "justify-center" : ""}`}>
        <span className={`font-mono text-[13px] tracking-[0.2em] uppercase ${light ? "text-accent" : "text-accent"}`}>{eyebrow}</span>
        {align !== "center" && !light && <div className="h-px bg-border-hairline flex-grow max-w-[100px]" />}
      </div>
      <h2 className={`font-display text-[48px] md:text-[72px] leading-[0.95] mb-6 ${light ? "text-bg-primary" : "text-text-primary"}`}>{title}</h2>
      {subline && <p className={`font-body text-xl md:text-[24px] leading-relaxed ${light ? "text-text-muted-d" : "text-text-muted"}`}>{subline}</p>}
    </div>
  );
}

export const FadeIn: React.FC<{ children: ReactNode; delay?: number; className?: string }> = ({ children, delay = 0, className = "" }) => (
  <motion.div
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 1 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.2, delay }}
    className={className}
  >
    {children}
  </motion.div>
);
