import { SectionHeader, Button, DataBlock, FadeIn } from "../components/UI";
import { AutopsyCard } from "../components/Cards";
import { Autopsy } from "../types";

const repairAutopsies: Autopsy[] = [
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
    id: "DM-0419",
    platform: "AMG C63 (W205)",
    title: "UNSAFE THIRD-PARTY TUNE RESTORED TO OEM",
    engineer: "Hassan A.",
    date: "2026-04-08",
    image: "https://images.unsplash.com/photo-1617469767053-d3b503a0b982?q=80&w=2062&auto=format&fit=crop",
    type: "REPAIR"
  }
];

export default function Repair() {
  return (
    <div className="pt-20">
      <section className="relative py-32 px-5 border-b border-border-hairline blueprint-grid min-h-[85vh] flex items-center">
        <div className="max-w-[1280px] w-full mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <FadeIn>
            <SectionHeader 
              eyebrow="DRIVERMADE · REPAIR DIVISION"
              title="NO PARTS SWAPPING. NO GUESSWORK."
              subline="Diagnostics-first repair. We find the cause before we charge for the cure. AED 650 buys you a diagnostic and a file you keep — even if you take it elsewhere."
            />
            <div className="flex flex-col sm:flex-row gap-5">
              <Button variant="whatsapp">WHATSAPP THE BENCH</Button>
              <Button variant="primary" onClick={() => window.location.href='/repair/diagnostic-intake'}>BOOK A DIAGNOSTIC</Button>
            </div>
          </FadeIn>
          <FadeIn delay={0.2} className="relative">
            <div className="aspect-square bg-bg-primary border border-border-hairline p-8 flex flex-col justify-between shadow-2xl relative group overflow-hidden">
               <div className="absolute inset-0 bg-signal/5 group-hover:bg-signal/10 transition-colors duration-700" />
               <div className="flex justify-between items-start z-10">
                 <div className="font-mono text-[10px] text-text-muted">ACTIVE_FAULT_DETECTED</div>
                 <div className="font-mono text-[10px] text-signal animate-pulse">OBD2_MIL_ON</div>
               </div>
               
               <div className="text-center space-y-6 z-10 flex-grow flex flex-col justify-center">
                  <div className="font-mono text-signal font-bold text-[80px] md:text-[120px] leading-none tracking-tighter mix-blend-multiply drop-shadow-[0_0_15px_rgba(193,39,45,0.4)]">P0301</div>
                  <div className="font-mono text-text-primary text-[14px] uppercase tracking-[0.2em]">Cylinder 1 Misfire Detected</div>
                  <div className="w-24 h-[1px] bg-signal mx-auto opacity-40 mt-8" />
               </div>
               
               <div className="flex justify-between items-end z-10">
                 <div className="font-mono text-[10px] text-text-muted flex flex-col gap-1">
                   <span>PENDING · P0300</span>
                   <span>PENDING · P0171</span>
                 </div>
                 <div className="w-12 h-12 border border-signal/20 flex items-center justify-center">
                   <div className="w-2 h-2 bg-signal rounded-full animate-ping" />
                 </div>
               </div>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="py-40 px-5 bg-bg-elevated border-b border-border-hairline blueprint-grid">
        <div className="max-w-[1280px] mx-auto">
          <FadeIn>
            <SectionHeader 
              eyebrow="THE DIAGNOSTIC HOUR · AED 650"
              title="WE CHARGE TO LOOK. HERE'S WHY."
              subline="Most workshops offer free inspections because they recover the cost on parts you don't need. We don't run that business model."
            />
          </FadeIn>
          <FadeIn delay={0.1}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-border-hairline border border-border-hairline shadow-xl">
              <DataBlock label="ONE HOUR" value="AED 650" subValue="Per Session" />
              <DataBlock label="ONE ENGINEER" value="SENIOR" subValue="Diagnostician" />
              <DataBlock label="ONE FILE" value="PDF" subValue="Yours to keep" />
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="py-40 px-5 blueprint-grid">
        <div className="max-w-[1280px] mx-auto">
          <FadeIn>
            <SectionHeader 
              eyebrow="RECENT REPAIR AUTOPSIES"
              title="THE WORK SPEAKS."
              subline="Read the methodology applied to real faults on the floor."
            />
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 mt-12">
            {repairAutopsies.map((item, i) => (
              <FadeIn key={item.id} delay={0.1 * i}>
                <AutopsyCard autopsy={item} />
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-40 px-5 border-t border-border-hairline bg-bg-primary relative overflow-hidden">
         <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1625049382604-db81d6f145be?q=80&w=2070&auto=format&fit=crop')] opacity-10 bg-cover bg-center mix-blend-luminosity grayscale" />
         <div className="max-w-[800px] mx-auto text-center relative z-10 space-y-12">
           <FadeIn>
             <h4 className="font-display text-[60px] md:text-[80px] leading-[0.9] text-text-primary">"DIAGNOSE FIRST. THEN DECIDE."</h4>
           </FadeIn>
           <FadeIn delay={0.1}>
             <Button className="mx-auto" onClick={() => window.location.href='/repair/diagnostic-intake'}>TELL US ABOUT YOUR CAR</Button>
           </FadeIn>
         </div>
      </section>
    </div>
  );
}
