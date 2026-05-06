import { motion } from "motion/react";
import { Button, SectionHeader, DataBlock, FadeIn, LiveTelemetry, Oscilloscope } from "../components/UI";
import { DivisionDoor, AutopsyCard } from "../components/Cards";
import { Autopsy } from "../types";

function TechnicalBackdrop() {
  return (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none bg-bg-primary">
      {/* High-contrast dark automotive image */}
      <motion.div 
        initial={{ opacity: 0, scale: 1.05 }}
        animate={{ opacity: 0.15, scale: 1 }}
        transition={{ duration: 2, ease: "easeOut" }}
        className="absolute inset-0 w-full h-full"
      >
        <img
          src="https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?q=80&w=2070&auto=format&fit=crop"
          alt="Engineering"
          className="w-full h-full object-cover grayscale mix-blend-luminosity"
        />
      </motion.div>

      {/* Blueprint grid overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03]" 
        style={{
          backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.5) 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
          backgroundPosition: 'center center'
        }}
      />

      {/* Vignette / Shadows */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,var(--color-bg-primary)_100%)] z-10" />
      <div className="absolute inset-0 bg-gradient-to-t from-bg-primary via-transparent to-transparent z-10" />

      {/* Animated Telemetry Traces */}
      <svg className="absolute inset-0 w-full h-full z-20 opacity-40 mix-blend-screen" viewBox="0 0 1000 400" preserveAspectRatio="none">
        <motion.path
          d="M0,250 C150,250 200,100 300,100 C450,100 500,300 650,300 C800,300 850,150 1000,150"
          fill="none"
          stroke="var(--color-accent)"
          strokeWidth="1.5"
          strokeDasharray="4 4"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: [0, 1, 0.5] }}
          transition={{ duration: 4, ease: "easeInOut", repeat: Infinity, repeatType: "reverse" }}
        />
        <motion.path
          d="M0,300 C200,300 250,50 400,50 C550,50 600,350 800,350 C950,350 980,200 1000,200"
          fill="none"
          stroke="rgba(255,255,255,0.1)"
          strokeWidth="1"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 6, ease: "easeInOut", repeat: Infinity }}
        />
      </svg>
      
      {/* Scanning Line */}
      <motion.div
        animate={{ top: ['0%', '100%'] }}
        transition={{ duration: 8, ease: "linear", repeat: Infinity }}
        className="absolute left-0 right-0 h-[1px] bg-accent/20 z-20 shadow-[0_0_15px_rgba(37,99,235,0.5)]"
      />
    </div>
  );
}

const featuredAutopsies: Autopsy[] = [
  {
    id: "DM-0431",
    platform: "BMW G30 540i",
    title: "RECURRING MISFIRE TRACED TO FUEL INJECTOR",
    engineer: "Hassan A.",
    date: "2026-04-22",
    image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=2070&auto=format&fit=crop",
    type: "REPAIR"
  },
  {
    id: "DM-0427",
    platform: "BMW G87 M2",
    title: "G87 M2 · STAGE 2 CALIBRATION + INTAKE + EXHAUST",
    engineer: "Faisal M.",
    date: "2026-04-15",
    image: "https://images.unsplash.com/photo-1621252179027-94459d278660?q=80&w=2070&auto=format&fit=crop",
    type: "PERFORMANCE"
  },
  {
    id: "DM-0419",
    platform: "AMG C63 (W205)",
    title: "UNSAFE THIRD-PARTY TUNE RESTORED TO OEM",
    engineer: "Hassan A.",
    date: "2026-04-08",
    image: "https://images.unsplash.com/photo-1617469767053-d3b503a0b982?q=80&w=2062&auto=format&fit=crop",
    type: "REPAIR"
  },
  {
    id: "DM-0398",
    platform: "PORSCHE 911 GT3",
    title: "TRACK OVERHEATING AUDIT + COOLING MODIFICATION",
    engineer: "Faisal M.",
    date: "2026-03-30",
    image: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?q=80&w=2012&auto=format&fit=crop",
    type: "PERFORMANCE"
  }
];

export default function Home() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative min-h-[95vh] flex items-center pt-32 pb-32 px-5 blueprint-grid overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-bg-primary/50 z-20" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(37,99,235,0.05)_0%,transparent_60%)] pointer-events-none mix-blend-multiply z-20" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(5,150,105,0.05)_0%,transparent_60%)] pointer-events-none mix-blend-multiply z-20" />
          {/* Replaced generic video with structural Oscilloscope trace spanning background */}
          <div className="absolute top-1/4 left-0 right-0 h-96 opacity-60 z-10 pointer-events-none">
            <Oscilloscope />
          </div>
          <div className="absolute top-2/3 left-0 right-0 h-48 opacity-30 z-10 pointer-events-none transform -scale-y-100">
            <Oscilloscope />
          </div>
          <TechnicalBackdrop />
        </div>

        {/* Structural Interface Elements */}
        <div className="absolute top-24 left-8 md:left-12 flex flex-col items-center gap-2 z-30 opacity-40 mix-blend-multiply hidden sm:flex">
          <div className="w-[1px] h-32 bg-text-primary" />
          <div className="w-1 h-1 bg-text-primary" />
          <span className="font-mono text-[9px] translate-y-8 -rotate-90 tracking-[0.3em]">STR:01_TENSION</span>
        </div>

        <div className="absolute bottom-24 right-8 md:right-12 flex items-center gap-2 z-30 opacity-40 mix-blend-multiply hidden sm:flex">
          <span className="font-mono text-[9px] tracking-[0.3em]">REF:DM_SYS_9</span>
          <div className="w-1 h-1 bg-text-primary" />
          <div className="w-32 h-[1px] bg-text-primary" />
        </div>

        <div className="relative z-30 max-w-[1280px] mx-auto w-full border-l border-border-hairline pl-8 md:pl-16 ml-4 sm:ml-20">
          {/* Top Left Corner Anchor */}
          <div className="absolute top-0 left-0 w-4 h-[1px] bg-accent" />
          <div className="absolute top-0 left-0 w-[1px] h-4 bg-accent" />
          
          {/* Bottom Left Corner Anchor */}
          <div className="absolute bottom-0 left-0 w-4 h-[1px] bg-accent" />
          <div className="absolute bottom-0 left-0 w-[1px] h-4 bg-accent" />

          <FadeIn>
            <div className="mb-16 inline-block py-2 pr-8 border-l-2 border-accent pl-6 bg-bg-elevated/80 backdrop-blur-md shadow-[0_8px_30px_rgb(0,0,0,0.04)] relative overflow-hidden group">
               <div className="absolute inset-0 bg-accent/5 group-hover:bg-accent/10 transition-colors" />
               <LiveTelemetry />
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div className="relative inline-block">
               {/* Behind Text Graphic */}
               <div className="absolute -left-12 top-1/4 w-8 h-[2px] bg-verify opacity-50 z-0" />
               <h1 className="font-display text-hero-m lg:text-[140px] text-text-primary mb-12 leading-[0.85] tracking-tight relative z-10 uppercase">
                 THE PROCESS <br /> <span className="text-transparent text-stroke-primary opacity-80 mix-blend-multiply">IS THE</span> PRODUCT.
               </h1>
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div className="font-body text-[24px] md:text-[30px] leading-[1.4] text-text-muted max-w-2xl mb-16 relative py-4 border-l-4 border-border-hairline pl-6 group">
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-accent transform scale-y-0 group-hover:scale-y-100 transition-transform origin-top z-10" />
              <span className="relative z-10">DriverMade is a precision tuning house in Abu Dhabi. We measure before we change, document every step, and hand you a <span className="text-text-primary font-medium tracking-tight">file you own</span>.</span>
            </div>
          </FadeIn>

          <FadeIn delay={0.3}>
            <div className="flex flex-col sm:flex-row gap-6 items-start">
              <Button onClick={() => window.location.href='/repair/diagnostic-intake'} className="uppercase">Book a Diagnostic</Button>
              <div className="flex items-center gap-4 group cursor-pointer" onClick={() => window.location.href='/the-method'}>
                <div className="w-12 h-12 border border-border-hairline flex items-center justify-center shrink-0 group-hover:border-text-primary transition-colors">
                  <div className="w-1.5 h-1.5 bg-text-primary scale-0 group-hover:scale-100 transition-transform duration-300" />
                </div>
                <span className="font-mono text-[13px] tracking-widest text-text-muted group-hover:text-text-primary transition-colors uppercase">Read the Method</span>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* The Two Doors */}
      <section className="grid grid-cols-1 lg:grid-cols-2 max-w-[1920px] mx-auto">
        <FadeIn delay={0.1}>
          <DivisionDoor 
            side="left"
            title="PERFORMANCE"
            subline="Calibration, builds, and the file that proves it."
            cta="ENTER THE PERFORMANCE DIVISION"
            image="https://images.unsplash.com/photo-1635398282361-b1e6ce6afce8?q=80&w=2028&auto=format&fit=crop"
            path="/performance"
          />
        </FadeIn>
        <FadeIn delay={0.2}>
          <DivisionDoor 
            side="right"
            title="REPAIR"
            subline="Diagnostics-first repair. No parts swapping. No guesswork."
            cta="ENTER THE REPAIR DIVISION"
            image="https://images.unsplash.com/photo-1616422321487-1be66299fcf6?q=80&w=2070&auto=format&fit=crop"
            path="/repair"
          />
        </FadeIn>
      </section>

      {/* M550i Working Demonstrator */}
      <section className="py-40 px-5 bg-bg-elevated border-b border-border-hairline blueprint-grid">
        <div className="max-w-[1280px] mx-auto">
          <FadeIn>
            <SectionHeader 
              eyebrow="THE WORKING DEMONSTRATOR"
              title="THE M550i. OUR REFERENCE CAR."
              subline="Built in public. Documented in full. Numbers measured, not claimed."
            />
          </FadeIn>

          <FadeIn delay={0.1}>
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-0 border border-border-hairline shadow-[0_30px_60px_rgba(0,0,0,0.05)] mt-12 bg-bg-primary">
               <div className="xl:col-span-6 2xl:col-span-7 bg-bg-primary overflow-hidden border-b xl:border-b-0 xl:border-r border-border-hairline relative group">
                  <div className="absolute inset-0 bg-accent/10 opacity-0 group-hover:opacity-100 transition-opacity z-10 mix-blend-multiply" />
                  {/* Scope lines across image */}
                  <div className="absolute top-1/2 left-0 right-0 h-px bg-white/20 z-10" />
                  <div className="absolute top-0 bottom-0 left-1/2 w-px bg-white/20 z-10" />
                  <div className="absolute top-1/2 left-1/2 w-8 h-8 -translate-x-1/2 -translate-y-1/2 border border-white/40 z-10 rounded-full" />
                  <div className="absolute top-4 left-4 font-mono text-[9px] text-white/60 tracking-[0.3em] z-10 p-1 bg-black/40 backdrop-blur-sm">TGT_LOCK: M550i_G30</div>

                  <img 
                    src="https://images.unsplash.com/photo-1542282088-fe8426682b8f?q=80&w=2069&auto=format&fit=crop" 
                    alt="M550i Reference Car" 
                    className="w-full h-full object-cover min-h-[500px] grayscale opacity-80 group-hover:opacity-100 group-hover:grayscale-[0.5] group-hover:scale-[1.02] transition-all duration-700"
                  />
               </div>

               <div className="xl:col-span-6 2xl:col-span-5 flex flex-col bg-bg-primary relative">
                  {/* Subtle scanline effect inside data block */}
                  <div className="absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(0,0,0,0.02)_50%)] bg-[length:100%_4px] pointer-events-none" />
                  
                  <div className="grid grid-cols-2 gap-px bg-border-hairline h-auto border-b border-border-hairline relative z-10">
                     <DataBlock label="POWER" value="682 BHP" subValue="523 BHP Baseline" />
                     <DataBlock label="TORQUE" value="890 NM" subValue="750 NM Baseline" />
                     <DataBlock label="0–100 KM/H" value="3.1s" subValue="3.8s Baseline" />
                     <DataBlock label="1/4 MILE" value="10.8s" subValue="11.4s Baseline" />
                  </div>
                  
                  <div className="p-10 xl:p-16 space-y-10 bg-bg-elevated flex-grow flex flex-col justify-between relative z-10">
                    <p className="font-body text-[22px] text-text-muted leading-[1.6]">
                      Every change to this car is documented as it happens. Every dyno pull is published. The M550i is the proof we won't make you take on faith.
                    </p>
                    <div className="space-y-8 mt-auto pt-8 border-t border-border-hairline">
                       <div className="font-mono text-[11px] text-text-muted uppercase tracking-[0.3em] flex flex-col gap-2">
                         <span className="text-accent">LAST VERIFIED · 2026-04-22</span>
                         <span className="">FILE REF · DM-0431</span>
                         <span className="">HARDWARE · MAHA MSR500</span>
                       </div>
                       <Button variant="secondary" className="w-full">READ THE M550i AUTOPSY</Button>
                    </div>
                  </div>
               </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Engineering Autopsies */}
      <section className="py-40 px-5 blueprint-grid">
        <div className="max-w-[1280px] mx-auto">
          <FadeIn>
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
              <SectionHeader 
                eyebrow="ENGINEERING AUTOPSIES"
                title="THE WORK SPEAKS. WE PUBLISH IT."
                subline="Every job we take on is documented and published. No reviews. No testimonials. Just the file."
              />
              <div className="pb-6">
                <Button variant="tertiary" onClick={() => window.location.href='/autopsies'}>VIEW ALL AUTOPSIES</Button>
              </div>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {featuredAutopsies.map((item, i) => (
              <FadeIn key={item.id} delay={0.1 * i}>
                <AutopsyCard autopsy={item} />
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Diagnostic Stack Teaser */}
      <section className="py-40 px-5 bg-text-primary text-bg-primary">
        <div className="max-w-[1280px] mx-auto relative z-10">
          <FadeIn>
            <div className="border border-border-hairline-d p-12 md:p-24 flex flex-col xl:flex-row items-center gap-20">
              <div className="flex-1 space-y-10">
                <SectionHeader 
                  light
                  eyebrow="THE DIAGNOSTIC STACK"
                  title="THE INSTRUMENTS BEHIND EVERY FILE."
                  subline="ISTA. XENTRY. ODIS. PIWIS. Pico Scope. Bosch FSA. Maha MSR. Hunter. The stack is named, by model, on every job we send back."
                />
                <Button onClick={() => window.location.href='/the-diagnostic-stack'}>SEE THE FULL STACK</Button>
              </div>
              <div className="flex-1 grid grid-cols-2 md:grid-cols-3 gap-px bg-border-hairline-d border border-border-hairline-d opacity-80 w-full">
                {[
                  "ISTA PLATFORM", "PICO SCOPE 4CH", "MAHA MSR500",
                  "XENTRY PLATFORM", "BOSCH FSA", "HUNTER HAWKEYE"
                ].map((tool, i) => (
                  <div key={i} className="aspect-square bg-text-primary flex items-center justify-center p-6 text-center hover:bg-bg-light transition-colors group">
                    <span className="font-mono text-[11px] font-bold text-text-muted-d tracking-widest leading-relaxed group-hover:text-accent transition-colors">{tool}</span>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* The File You Own Teaser */}
      <section className="py-40 px-5 bg-bg-elevated blueprint-grid">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 xl:grid-cols-2 gap-24 items-center">
          <FadeIn className="order-2 xl:order-1 relative group">
             <div className="absolute inset-0 bg-accent/20 blur-[100px] group-hover:bg-accent/40 transition-colors duration-700" />
             <div className="relative aspect-[3/4] bg-bg-primary border border-border-hairline p-10 lg:p-16 shadow-[0_30px_60px_rgba(0,0,0,0.05)] flex flex-col justify-between">
                
                {/* Corner Accents on File */}
                <div className="absolute top-4 left-4 w-2 h-2 border-t border-l border-border-hairline-d" />
                <div className="absolute top-4 right-4 w-2 h-2 border-t border-r border-border-hairline-d" />
                <div className="absolute bottom-4 left-4 w-2 h-2 border-b border-l border-border-hairline-d" />
                <div className="absolute bottom-4 right-4 w-2 h-2 border-b border-r border-border-hairline-d" />

                <div className="flex justify-between items-start border-b border-border-hairline pb-8 mb-10">
                   <div className="w-20 h-1 bg-accent shadow-[0_0_10px_rgba(37,99,235,0.3)]" />
                   <div className="font-mono text-[12px] text-text-muted text-right uppercase tracking-[0.2em] leading-relaxed">
                     DM-0431 <br/> VERSION 1.2
                   </div>
                </div>
                
                <div className="space-y-6 flex-grow relative">
                  <div className="absolute left-0 top-0 bottom-0 w-[1px] bg-border-hairline" />
                  <div className="pl-6 space-y-6">
                    <div className="flex gap-4">
                       <div className="w-12 h-12 bg-text-primary/5 flex items-center justify-center border border-border-hairline">
                          <span className="font-mono text-[10px] text-text-muted">A1</span>
                       </div>
                       <div className="flex-1 space-y-2 py-1">
                          <div className="h-4 w-1/3 bg-text-primary/10" />
                          <div className="h-3 w-full bg-text-primary/5" />
                       </div>
                    </div>

                    <div className="h-48 w-full bg-bg-elevated my-8 flex items-center justify-center border border-border-hairline overflow-hidden relative">
                       <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.03)_1px,transparent_1px)] bg-[size:10px_10px]" />
                       <svg className="w-full h-full absolute inset-0 opacity-20" preserveAspectRatio="none" viewBox="0 0 100 100">
                         <path d="M0,80 L20,70 L40,60 L60,80 L80,20 L100,50" stroke="var(--color-accent)" strokeWidth="2" fill="none" />
                       </svg>
                       <span className="font-mono text-[10px] text-text-primary/40 tracking-widest relative bg-bg-elevated px-2 py-1 border border-border-hairline">TELEMETRY_OBFUSCATED</span>
                    </div>

                    <div className="space-y-3">
                       <div className="h-3 w-full bg-text-primary/5" />
                       <div className="h-3 w-[90%] bg-text-primary/5" />
                       <div className="h-3 w-[80%] bg-text-primary/5" />
                    </div>
                  </div>
                </div>
                
                <div className="border-t border-border-hairline pt-8 mt-12 flex justify-between items-end">
                   <div className="space-y-2">
                     <span className="font-mono text-[9px] text-text-muted tracking-[0.3em] uppercase">Authorized By</span>
                     <div className="h-1 w-32 bg-text-primary/10" />
                   </div>
                   <div className="font-mono text-verify text-[10px] border border-verify/30 px-3 py-1 bg-verify/5 uppercase tracking-widest flex items-center gap-2">
                     <div className="w-1.5 h-1.5 bg-verify animate-pulse" /> SIGNED_HASSAN_A
                   </div>
                </div>
             </div>
          </FadeIn>
          
          <FadeIn delay={0.2} className="order-1 xl:order-2 space-y-12 relative">
             {/* Background graphic line */}
             <div className="absolute -left-20 top-0 bottom-0 w-[1px] bg-border-hairline hidden xl:block" />
             <SectionHeader 
               eyebrow="THE FILE YOU OWN"
               title="ONE HOUR. ONE ENGINEER. ONE FILE YOU OWN."
               subline="Every diagnostic produces a signed, versioned document you keep. Logs, photographs, recommendations, parameters, and the engineer who did the work. If you sell the car, the file goes with it."
             />
             <Button onClick={() => window.location.href='/the-file-you-own'} className="uppercase relative group overflow-hidden">
               <span className="relative z-10">Download a Sample File</span>
             </Button>
          </FadeIn>
        </div>
      </section>

      {/* Founder Anchor */}
      <section className="py-40 px-5 bg-bg-primary border-t border-border-hairline relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(37,99,235,0.03)_0%,transparent_70%)] pointer-events-none mix-blend-multiply" />
        <div className="max-w-[1000px] mx-auto relative z-10">
          <FadeIn>
             <div className="border border-border-hairline p-10 md:p-20 bg-bg-elevated relative shadow-sm">
                {/* Visual corners */}
                <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-accent" />
                <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-accent" />
                
                <div className="flex flex-col items-center text-center space-y-12">
                  <SectionHeader 
                    align="center"
                    eyebrow="WHY DRIVERMADE EXISTS."
                    title="THE WORK SPEAKS FOR ITSELF."
                  />
                  <div className="w-px h-12 bg-border-hairline" />
                  <p className="text-[24px] md:text-[32px] font-body leading-[1.6] text-text-primary px-4 md:px-12">
                    "I built DriverMade because I was tired of customers paying for parts they didn't need. Tired of cars going in for one symptom and coming out with three new ones. Tired of receipts that didn't say anything. If we can't tell you exactly what's wrong with your car and prove it, we won't charge you to guess. That's the entire business."
                  </p>
                  
                  <div className="pt-8 border-t border-border-hairline w-full flex justify-center items-center gap-6">
                     <div className="w-12 h-px bg-border-hairline" />
                     <span className="font-mono text-accent text-[13px] uppercase tracking-[0.3em] font-medium">HASSAN A. · FOUNDER</span>
                     <div className="w-12 h-px bg-border-hairline" />
                  </div>
                </div>
             </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
